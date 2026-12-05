/**
 * KPC image decoder.
 *
 * Decodes SEGA's KPC tile-based image format into RGBA pixel data.
 * Supports 4bpp and 8bpp tiles with palette, tilemap flipping,
 * and auto-cropping to non-transparent content.
 *
 * The header fields are read the way the ROM's parser reads them (arm9
 * 0x0200598c; sgst-explo img-extractor-tools/IMAGE_FORMATS.md has the full
 * header):
 *   0x0A: bit 0 set = the map block is LZ10-compressed
 *   0x0B: bit 0 set = the tile block is LZ10-compressed
 *   0x0C: map width in tiles (u16)
 *   0x0E: map height in tiles (u16)
 *   0x10: map block size (stored bytes), 0x14: its offset
 *   0x1D: 0 = 4bpp tiles (32 bytes each), anything else = 8bpp (64 bytes)
 *   0x5C: tile block size (stored bytes), 0x60: its offset
 *   0x80: palette size in bytes, 0x84: its offset
 * The tile depth is not worked out from the block sizes: a tile block can
 * hold more tiles than the map uses.
 */

import {lz10Decompress} from '@/utils/nfp-unpack';

export type DecodedImage = {
	/** RGBA pixel data */
	rgba: Uint8Array;
	/** Width after auto-crop */
	width: number;
	/** Height after auto-crop */
	height: number;
};

// ============================================================================
// Helpers
// ============================================================================

/**
 * Read one block. `compressed` is the block's bit in the header mask; a
 * stream that does not decode as LZ10 is read as stored bytes.
 */
function readBlock(
	buf: Uint8Array,
	offset: number,
	rawSize: number,
	compressed: boolean,
): Uint8Array {
	if (compressed) {
		const dec = lz10Decompress(buf, offset);
		if (dec) return dec;
	}
	return new Uint8Array(buf.buffer, buf.byteOffset + offset, rawSize);
}

// ============================================================================
// KPC decoder
// ============================================================================

/**
 * Decode a KPC file into RGBA pixel data.
 *
 * @param buf - Raw KPC file bytes
 * @param crop - If true, auto-crop to non-transparent bounding box (default: false)
 */
export function decodeKpc(buf: Uint8Array, crop = false): DecodedImage {
	const magic = String.fromCharCode(
		buf[0] ?? 0,
		buf[1] ?? 0,
		buf[2] ?? 0,
		buf[3] ?? 0,
	);
	if (magic !== '2CPK') throw new Error(`Not KPC: ${magic}`);
	const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);

	const mapW = view.getUint16(0x0c, true);
	const mapH = view.getUint16(0x0e, true);
	const tilemapSize = view.getUint32(0x10, true);
	const dataStart = view.getUint32(0x14, true);
	const tileDataSize = view.getUint32(0x5c, true);
	const tileDataOff = view.getUint32(0x60, true);
	const palSize = view.getUint32(0x80, true);
	const palOff = view.getUint32(0x84, true);

	// Read tilemap and tile data — LZ10 compressed or raw, by the header masks
	const mapCompressed = ((buf[0x0a] ?? 0) & 1) !== 0;
	const tilesCompressed = ((buf[0x0b] ?? 0) & 1) !== 0;
	const tilemapDec = readBlock(buf, dataStart, tilemapSize, mapCompressed);
	const tilemap = new Uint16Array(
		tilemapDec.buffer,
		tilemapDec.byteOffset,
		tilemapDec.length / 2,
	);
	const tileDec = readBlock(buf, tileDataOff, tileDataSize, tilesCompressed);

	// Tile depth from the header flag
	const bpp = (buf[0x1d] ?? 0) === 0 ? 4 : 8;
	const bytesPerTile = bpp === 4 ? 32 : 64;

	// Parse RGB555 palette
	const palEntries = palSize / 2;
	const pal = new Uint8Array(palEntries * 4);
	for (let i = 0; i < palEntries; i += 1) {
		const v = view.getUint16(palOff + i * 2, true);
		const transp = bpp === 4 ? i % 16 === 0 : i === 0;
		pal[i * 4] = (v & 0x1f) << 3;
		pal[i * 4 + 1] = ((v >> 5) & 0x1f) << 3;
		pal[i * 4 + 2] = ((v >> 10) & 0x1f) << 3;
		pal[i * 4 + 3] = transp ? 0 : 255;
	}

	// Render tilemap → RGBA
	const imgW = mapW * 8;
	const imgH = mapH * 8;
	const rgba = new Uint8Array(imgW * imgH * 4);

	for (let my = 0; my < mapH; my += 1) {
		for (let mx = 0; mx < mapW; mx += 1) {
			const entry = tilemap[my * mapW + mx] ?? 0;
			const tileNum = entry & 0x3_ff;
			const hflip = (entry >> 10) & 1;
			const vflip = (entry >> 11) & 1;
			const palNum = (entry >> 12) & 0xf;
			const palBase = palNum * 16;
			const tOff = tileNum * bytesPerTile;
			if (tOff + bytesPerTile > tileDec.length) continue;

			for (let py = 0; py < 8; py += 1) {
				for (let px = 0; px < 8; px += 1) {
					const srcPx = hflip ? 7 - px : px;
					const srcPy = vflip ? 7 - py : py;
					let ci: number;
					if (bpp === 4) {
						const b = tileDec[tOff + srcPy * 4 + (srcPx >> 1)] ?? 0;
						ci = srcPx & 1 ? (b >> 4) & 0xf : b & 0xf;
					} else {
						ci = tileDec[tOff + srcPy * 8 + srcPx] ?? 0;
					}
					if (ci === 0) continue;
					const pi = bpp === 4 ? palBase + ci : ci;
					const oi = ((my * 8 + py) * imgW + (mx * 8 + px)) * 4;
					rgba[oi] = pal[pi * 4] ?? 0;
					rgba[oi + 1] = pal[pi * 4 + 1] ?? 0;
					rgba[oi + 2] = pal[pi * 4 + 2] ?? 0;
					rgba[oi + 3] = pal[pi * 4 + 3] ?? 0;
				}
			}
		}
	}

	if (crop) {
		return autoCrop(rgba, imgW, imgH);
	}
	return {rgba, width: imgW, height: imgH};
}

function autoCrop(rgba: Uint8Array, imgW: number, imgH: number): DecodedImage {
	let minX = imgW;
	let minY = imgH;
	let maxX = 0;
	let maxY = 0;
	for (let y = 0; y < imgH; y += 1) {
		for (let x = 0; x < imgW; x += 1) {
			if ((rgba[(y * imgW + x) * 4 + 3] ?? 0) > 0) {
				if (x < minX) minX = x;
				if (x > maxX) maxX = x;
				if (y < minY) minY = y;
				if (y > maxY) maxY = y;
			}
		}
	}
	if (maxX < minX) return {rgba: new Uint8Array(4), width: 1, height: 1};

	const cw = maxX - minX + 1;
	const ch = maxY - minY + 1;
	const cropped = new Uint8Array(cw * ch * 4);
	for (let y = 0; y < ch; y += 1) {
		for (let x = 0; x < cw; x += 1) {
			const si = ((minY + y) * imgW + (minX + x)) * 4;
			const di = (y * cw + x) * 4;
			cropped[di] = rgba[si] ?? 0;
			cropped[di + 1] = rgba[si + 1] ?? 0;
			cropped[di + 2] = rgba[si + 2] ?? 0;
			cropped[di + 3] = rgba[si + 3] ?? 0;
		}
	}
	return {rgba: cropped, width: cw, height: ch};
}

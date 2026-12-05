import fs from 'node:fs';
import path from 'node:path';
import {type DecodedImage, decodeKpc} from '@/utils/kpc-decode';
import {unpackNfp} from '@/utils/nfp-unpack';

const NFP_FIXTURE = path.resolve(
	import.meta.dirname,
	'__fixtures__/kpcbustup.nfp',
);

const hasFixture = fs.existsSync(NFP_FIXTURE);

// ============================================================================
// Hand-made files
// ============================================================================

type KpcParts = {
	mapW: number;
	mapH: number;
	/** Map cells, one u16 each */
	cells: number[];
	/** Tile block, as decoded */
	tiles: Uint8Array;
	/** RGB555 palette entries */
	palette: number[];
	is8bpp: boolean;
	/** Store the map block as an LZ10 stream and set its mask bit */
	mapLz?: boolean;
	/** Store the tile block as an LZ10 stream and set its mask bit */
	tilesLz?: boolean;
};

/** An LZ10 stream of literals only: a zero flag byte before every 8 bytes. */
function lz10Literals(data: Uint8Array): Uint8Array {
	// Header: the type byte 0x10, then the decoded size as 24 bits
	const header = new Uint8Array(4);
	new DataView(header.buffer).setUint32(0, data.length * 0x1_00 + 0x10, true);
	const out = [...header];
	for (let i = 0; i < data.length; i += 8) {
		out.push(0x00, ...data.subarray(i, i + 8));
	}
	return new Uint8Array(out);
}

function align32(n: number): number {
	return Math.ceil(n / 32) * 32;
}

/**
 * Lay out a KPC file: the 0xC0-byte header, then the map block, the tile
 * block and the palette, each starting on a multiple of 32.
 */
function buildKpc(parts: KpcParts): Uint8Array {
	const mapRaw = new Uint8Array(parts.cells.length * 2);
	const mapView = new DataView(mapRaw.buffer);
	parts.cells.forEach((cell, i) => {
		mapView.setUint16(i * 2, cell, true);
	});
	const map = parts.mapLz ? lz10Literals(mapRaw) : mapRaw;
	const tiles = parts.tilesLz ? lz10Literals(parts.tiles) : parts.tiles;

	const mapOff = 0xc0;
	const tileOff = align32(mapOff + map.length);
	const palOff = align32(tileOff + tiles.length);
	const buf = new Uint8Array(palOff + parts.palette.length * 2);
	const view = new DataView(buf.buffer);

	buf.set(new TextEncoder().encode('2CPK'));
	// One map block, one tile block, one palette block
	buf[0x06] = 1;
	buf[0x07] = 1;
	buf[0x08] = 1;
	buf[0x0a] = parts.mapLz ? 1 : 0;
	buf[0x0b] = parts.tilesLz ? 1 : 0;
	view.setUint16(0x0c, parts.mapW, true);
	view.setUint16(0x0e, parts.mapH, true);
	view.setUint32(0x10, map.length, true);
	view.setUint32(0x14, mapOff, true);
	buf[0x1d] = parts.is8bpp ? 1 : 0;
	view.setUint32(0x5c, tiles.length, true);
	view.setUint32(0x60, tileOff, true);
	view.setUint32(0x80, parts.palette.length * 2, true);
	view.setUint32(0x84, palOff, true);

	buf.set(map, mapOff);
	buf.set(tiles, tileOff);
	parts.palette.forEach((color, i) => {
		view.setUint16(palOff + i * 2, color, true);
	});
	return buf;
}

function pixel(img: DecodedImage, x: number, y: number): number[] {
	const i = (y * img.width + x) * 4;
	return [...img.rgba.subarray(i, i + 4)];
}

// RGB555 palette entries and the RGBA they decode to
const RED = 0x00_1f;
const GREEN = 0x03_e0;
const BLUE = 0x7c_00;
const WHITE = 0x7f_ff;
const MAGENTA = 0x7c_1f;
const RED_RGBA = [248, 0, 0, 255];
const GREEN_RGBA = [0, 248, 0, 255];
const BLUE_RGBA = [0, 0, 248, 255];
const WHITE_RGBA = [248, 248, 248, 255];
const MAGENTA_RGBA = [248, 0, 248, 255];
const TRANSPARENT = [0, 0, 0, 0];

/**
 * A 4bpp file whose tile block holds four tiles while its map uses tiles 0
 * and 1 only: 128 tile bytes over 2 tiles is 64 bytes a tile, the size of
 * an 8bpp tile. Tile 1 has colour 1 / 2 on the even / odd pixels of its top
 * row and colour 3 / 4 below. The map is two cells of tile 1: palette row 0,
 * then palette row 1 mirrored left to right.
 */
function fourBppWithSpareTiles(): KpcParts {
	const tiles = new Uint8Array(4 * 32);
	tiles.fill(0x21, 32, 36);
	tiles.fill(0x43, 36, 64);
	tiles.fill(0x55, 64);
	const palette = new Array<number>(32).fill(0);
	palette.splice(1, 4, RED, GREEN, BLUE, WHITE);
	palette.splice(17, 4, WHITE, BLUE, GREEN, RED);
	return {
		mapW: 2,
		mapH: 1,
		cells: [0x00_01, 0x14_01],
		tiles,
		palette,
		is8bpp: false,
	};
}

/**
 * An 8bpp file with one 64-byte tile: with tile 0 alone in use, the map
 * gives no bytes-per-tile figure to tell the depth from. The tile's top row
 * is colours 0, 1, 2, 16, 17, 31, 0, 1; the other rows are colour 16.
 */
function eightBppWithOneTile(): KpcParts {
	const tiles = new Uint8Array(64).fill(16);
	tiles.set([0, 1, 2, 16, 17, 31, 0, 1]);
	const palette = new Array<number>(32).fill(0);
	palette[1] = RED;
	palette[2] = GREEN;
	palette[16] = BLUE;
	palette[17] = WHITE;
	palette[31] = MAGENTA;
	return {
		mapW: 1,
		mapH: 1,
		cells: [0x00_00],
		tiles,
		palette,
		is8bpp: true,
	};
}

/**
 * A 4bpp file with a stored (not compressed) 4×4 map whose first cell is
 * tile 16 with palette row 1: the map's bytes 10 10 00 00 also read as the
 * header of a 16-byte LZ10 stream. Tile 16 is colour 1 all over.
 */
function storedMapStartingWith0x10(): KpcParts {
	const cells = new Array<number>(16).fill(0);
	cells[0] = 0x10_10;
	const tiles = new Uint8Array(17 * 32);
	tiles.fill(0x11, 16 * 32);
	const palette = new Array<number>(32).fill(0);
	palette[17] = GREEN;
	return {mapW: 4, mapH: 4, cells, tiles, palette, is8bpp: false};
}

describe('decodeKpc tile depth', () => {
	it('reads 4bpp from the header flag when the tile block holds spare tiles', () => {
		const img = decodeKpc(buildKpc(fourBppWithSpareTiles()));
		expect(img.width).toBe(16);
		expect(img.height).toBe(8);
		// Cell 0: palette row 0
		expect(pixel(img, 0, 0)).toEqual(RED_RGBA);
		expect(pixel(img, 1, 0)).toEqual(GREEN_RGBA);
		expect(pixel(img, 0, 1)).toEqual(BLUE_RGBA);
		expect(pixel(img, 1, 1)).toEqual(WHITE_RGBA);
		expect(pixel(img, 7, 7)).toEqual(WHITE_RGBA);
		// Cell 1: mirrored, palette row 1
		expect(pixel(img, 8, 0)).toEqual(BLUE_RGBA);
		expect(pixel(img, 9, 0)).toEqual(WHITE_RGBA);
		expect(pixel(img, 8, 7)).toEqual(RED_RGBA);
		expect(pixel(img, 9, 7)).toEqual(GREEN_RGBA);
	});

	it('reads 8bpp from the header flag when the map uses tile 0 only', () => {
		const img = decodeKpc(buildKpc(eightBppWithOneTile()));
		expect(img.width).toBe(8);
		expect(img.height).toBe(8);
		// Only colour 0 is transparent; 16 and up index the one palette
		expect(pixel(img, 0, 0)).toEqual(TRANSPARENT);
		expect(pixel(img, 1, 0)).toEqual(RED_RGBA);
		expect(pixel(img, 2, 0)).toEqual(GREEN_RGBA);
		expect(pixel(img, 3, 0)).toEqual(BLUE_RGBA);
		expect(pixel(img, 4, 0)).toEqual(WHITE_RGBA);
		expect(pixel(img, 5, 0)).toEqual(MAGENTA_RGBA);
		expect(pixel(img, 6, 0)).toEqual(TRANSPARENT);
		expect(pixel(img, 7, 0)).toEqual(RED_RGBA);
		expect(pixel(img, 0, 1)).toEqual(BLUE_RGBA);
		expect(pixel(img, 7, 7)).toEqual(BLUE_RGBA);
	});

	it('reads any non-zero header flag as 8bpp', () => {
		const file = buildKpc(eightBppWithOneTile());
		file[0x1d] = 0x80;
		const img = decodeKpc(file);
		expect(pixel(img, 3, 0)).toEqual(BLUE_RGBA);
		expect(pixel(img, 5, 0)).toEqual(MAGENTA_RGBA);
	});
});

describe('decodeKpc block compression', () => {
	it('reads a block as stored when its mask bit is clear, whatever its first byte', () => {
		const img = decodeKpc(buildKpc(storedMapStartingWith0x10()));
		expect(img.width).toBe(32);
		expect(img.height).toBe(32);
		expect(pixel(img, 0, 0)).toEqual(GREEN_RGBA);
		expect(pixel(img, 7, 7)).toEqual(GREEN_RGBA);
		expect(pixel(img, 8, 0)).toEqual(TRANSPARENT);
		expect(pixel(img, 0, 8)).toEqual(TRANSPARENT);
	});

	it('decodes the blocks whose mask bits are set as LZ10', () => {
		const parts = fourBppWithSpareTiles();
		const stored = decodeKpc(buildKpc(parts));
		expect(decodeKpc(buildKpc({...parts, mapLz: true}))).toEqual(stored);
		expect(decodeKpc(buildKpc({...parts, tilesLz: true}))).toEqual(stored);
		const both = buildKpc({...parts, mapLz: true, tilesLz: true});
		expect(decodeKpc(both)).toEqual(stored);
	});
});

// ============================================================================
// Local fixture (not in the repository)
// ============================================================================

describe.skipIf(!hasFixture)('decodeKpc', () => {
	let kpcFiles: {name: string; data: Uint8Array}[];

	beforeAll(() => {
		const nfpData = new Uint8Array(fs.readFileSync(NFP_FIXTURE));
		kpcFiles = unpackNfp(nfpData);
	});

	it('decodes the first KPC file', () => {
		const [first] = kpcFiles;
		expect(first).toBeDefined();
		if (!first) return;
		const result = decodeKpc(first.data);
		expect(result.width).toBeGreaterThan(0);
		expect(result.height).toBeGreaterThan(0);
		expect(result.rgba.length).toBe(result.width * result.height * 4);
	});

	it('decodes all KPC files without throwing', () => {
		let decoded = 0;
		for (const f of kpcFiles) {
			const result = decodeKpc(f.data);
			expect(result.width).toBeGreaterThan(0);
			expect(result.height).toBeGreaterThan(0);
			decoded += 1;
		}
		expect(decoded).toBe(kpcFiles.length);
	});

	it('produces reasonable portrait dimensions', () => {
		const [first] = kpcFiles;
		expect(first).toBeDefined();
		if (!first) return;
		const result = decodeKpc(first.data);
		expect(result.width).toBeGreaterThanOrEqual(32);
		expect(result.width).toBeLessThanOrEqual(512);
		expect(result.height).toBeGreaterThanOrEqual(32);
		expect(result.height).toBeLessThanOrEqual(512);
	});

	it('has non-transparent pixels', () => {
		const [first] = kpcFiles;
		expect(first).toBeDefined();
		if (!first) return;
		const result = decodeKpc(first.data);
		let hasOpaque = false;
		for (let i = 3; i < result.rgba.length; i += 4) {
			if ((result.rgba[i] ?? 0) > 0) {
				hasOpaque = true;
				break;
			}
		}
		expect(hasOpaque).toBe(true);
	});

	it('throws for non-KPC data', () => {
		const bad = new Uint8Array(256).fill(0);
		expect(() => decodeKpc(bad)).toThrow('Not KPC');
	});
});

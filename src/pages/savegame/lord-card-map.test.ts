/**
 * Every lord of public/data/lords.json reaches its own ownership slot
 * (profile 0x52 + No), and the Cards tab's edits land there.
 */

import fs from 'node:fs';
import path from 'node:path';
import {CARD_TABLE, extractProfile, replaceSave} from '@/save-tools';
import {parseSav} from '@/save-tools/save-io';
import type {LordCard} from '@/types/gamedata';
import {
	cardIdForLord,
	cardTableEntryForLord,
	setCardQuantity,
} from './lord-card-map';

const DATA = path.resolve(import.meta.dirname, '../../../public/data');
const LORDS: LordCard[] = JSON.parse(
	fs.readFileSync(path.join(DATA, 'lords.json'), 'utf8'),
);
const VANILLA = new Uint8Array(fs.readFileSync(path.join(DATA, 'vanilla.sav')));

const CARD_BASE = 0x52;

const TABLE_FACTION: Record<LordCard['faction'], string> = {
	Wei: 'Wei',
	Shu: 'Shu',
	Wu: 'Wu',
	Other: 'Han',
	LE: 'LE',
	EX: 'EX',
	DS: 'DS',
};

function lordByIndex(cardIndex: string): LordCard {
	const lord = LORDS.find(l => l.cardIndex === cardIndex);
	if (!lord) throw new Error(`no lord ${cardIndex}`);
	return lord;
}

function slotOf(lord: LordCard): number {
	const entry = cardTableEntryForLord(lord);
	if (!entry) throw new Error(`no row for ${lord.cardIndex}`);
	return entry.no;
}

async function cardBytes(sav: Uint8Array): Promise<Uint8Array> {
	const block = (await parseSav(sav)).blocks.get('profile');
	if (!block) throw new Error('no profile block');
	return block.slice(CARD_BASE, CARD_BASE + 232);
}

describe('CARD_TABLE', () => {
	it('has one row per slot, key and CardId', () => {
		expect(CARD_TABLE).toHaveLength(192);
		expect(new Set(CARD_TABLE.map(e => e.no)).size).toBe(192);
		expect(new Set(CARD_TABLE.map(e => e.cardId)).size).toBe(192);
		expect(new Set(CARD_TABLE.map(e => e.gameCardId)).size).toBe(192);
	});
});

describe('lord → CARD_TABLE row', () => {
	it('maps all 192 lords to distinct rows with the same name', () => {
		expect(LORDS).toHaveLength(192);
		const seen = new Set<string>();
		for (const lord of LORDS) {
			const entry = cardTableEntryForLord(lord);
			expect(entry, lord.cardIndex).toBeDefined();
			if (!entry) continue;
			expect(entry.gameCardId).toBe(lord.cardId);
			expect(entry.name, lord.cardIndex).toBe(lord.name);
			expect(entry.faction, lord.cardIndex).toBe(TABLE_FACTION[lord.faction]);
			expect(cardIdForLord(lord)).toBe(entry.cardId);
			seen.add(entry.cardId);
		}
		expect(seen.size).toBe(192);
	});

	it('puts the special cards in the slots the game reads', () => {
		// The Card Gallery shows a count written at 0x52 + 7 on 魏006, so
		// the slot is the No column, not the CARDDATA record position (6).
		expect(slotOf(lordByIndex('魏006'))).toBe(7);
		expect(slotOf(lordByIndex('LE001'))).toBe(147); // Jia Xu, CardId 0x9006
		expect(slotOf(lordByIndex('LE011'))).toBe(157); // Cao Cao, CardId 0x9001
		expect(slotOf(lordByIndex('Ex.008'))).toBe(203); // Ling Tong, 0xB006
		expect(slotOf(lordByIndex('DS001'))).toBe(213); // Kuai Yue, 0xB016
		expect(slotOf(lordByIndex('DS017'))).toBe(198); // Lady Guo, 0xB001
	});
});

describe('Cards tab edit after "Unlock all"', () => {
	it.each([
		'LE001',
		'Ex.008',
		'DS001',
	])('sets %s to 3 copies and keeps every other lord at 1', async cardIndex => {
		const lord = lordByIndex(cardIndex);
		const profile = await extractProfile(VANILLA);
		profile.cards = {unlockAll: true, cards: {}};
		setCardQuantity(profile, LORDS, cardIdForLord(lord), 3, lord.name);

		const sav = await replaceSave(VANILLA, profile);
		const bytes = await cardBytes(sav);
		// vanilla.sav owns no card, so each slot is written as a draw would
		// write it: 0x30 | copies.
		for (const other of LORDS) {
			const want = other === lord ? 0x33 : 0x31;
			expect(bytes[slotOf(other)], other.cardIndex).toBe(want);
		}

		// The editor reads the same counts back.
		const back = await extractProfile(sav);
		expect(back.cards.cards[cardIdForLord(lord)]?.quantity).toBe(3);
		for (const other of LORDS) {
			if (other === lord) continue;
			expect(back.cards.cards[cardIdForLord(other)]?.quantity).toBe(1);
		}
	});
});

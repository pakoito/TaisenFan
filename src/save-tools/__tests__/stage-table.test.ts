/**
 * The save editor's DUEL stage names are the game's: each stage's name equals
 * the DeckName of its DeckNo in the site's own deck data
 * (public/data/decks.json, written by sgst-explo's `npm run gamedata:sync`).
 */

import fs from 'node:fs';
import path from 'node:path';
import {STAGE_TABLE} from '@/save-tools/stage-table';

type DeckEntry = {deckNo: number; difficulty: string; name: string};

const DECKS: DeckEntry[] = JSON.parse(
	fs.readFileSync(
		path.resolve(import.meta.dirname, '../../../public/data/decks.json'),
		'utf8',
	),
);

describe('STAGE_TABLE', () => {
	it('has one stage per DUEL deck', () => {
		expect(STAGE_TABLE).toHaveLength(DECKS.length);
	});

	it('names every stage as the game names its deck', () => {
		const byDeckNo = new Map(DECKS.map(d => [d.deckNo, d]));
		for (const stage of STAGE_TABLE) {
			const deck = byDeckNo.get(stage.deckNo);
			expect(deck?.difficulty).toBe(stage.difficulty);
			expect(deck?.name).toBe(stage.name);
		}
	});
});

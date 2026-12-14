/**
 * Training Stage lookup table — maps stage names to DeckNo.
 *
 * Format: "Easy-01" through "Easy-20", "Normal-01" through "Normal-40", "Hard-01" through "Hard-20"
 *
 * DeckNo mapping (from game files):
 *   - Easy: DeckNo 2-21 (20 stages from CDECKEASY.TBL) - always available
 *   - Normal: DeckNo 22-61 (40 stages from CDECKNORMAL.TBL) - unlocked by bit 6 of 0x455
 *   - Hard: DeckNo 62-81 (20 stages from CDECKHARD.TBL) - unlocked by bit 7 of 0x455
 *
 * Note: The game also has CDECKYOKO (DeckNo 106-155) which are arcade leftovers, not tracked.
 *
 * Names are the game's own (the CDECK tables' DeckName, as on the site's DUEL Decks page),
 * by DeckNo; `stage-table.test.ts` checks them against public/data/decks.json.
 */

export type StageEntry = {
	stageId: string; // "Easy-01", "Normal-15", "Hard-20", etc.
	deckNo: number; // Internal DeckNo (2-81)
	difficulty: 'Easy' | 'Normal' | 'Hard';
	index: number; // 1-based index within difficulty (1-20 or 1-40)
	name: string; // Army/stage name
};

// Easy stages (20 stages, DeckNo 2-21, from CDECKEASY.TBL)
const EASY_STAGES: [number, string][] = [
	[1, 'Horse Drill'],
	[2, 'Spear Drill'],
	[3, 'Bow Drill'],
	[4, 'Niu Jin Army'],
	[5, 'Lu Fan Army'],
	[6, 'Gongsun Army'],
	[7, 'Wang Ping Army'],
	[8, 'Zuo Ci Army'],
	[9, 'Shu Flowers'],
	[10, 'Cao Brothers'],
	[11, 'Yu Jin Army'],
	[12, 'Jiang Qin Army'],
	[13, 'Guo Jia Army'],
	[14, 'Guan Yu Army'],
	[15, 'Ding Feng Army'],
	[16, 'Cao Hong Army'],
	[17, 'Ma Liang Army'],
	[18, 'Doom Princess'],
	[19, 'Jian Yong Army'],
	[20, 'Lady Guo Army'],
];

// Normal stages (40 stages, DeckNo 22-61, from CDECKNORMAL.TBL)
const NORMAL_STAGES: [number, string][] = [
	[1, 'Ji Ling Army'],
	[2, 'Kan Ze Army'],
	[3, 'Xiahou Dun Army'],
	[4, 'Garden Brothers'],
	[5, 'Li Ru Army'],
	[6, 'Sun Family'],
	[7, 'Zhuge Liang'],
	[8, 'Yellow Turban'],
	[9, 'Yi Ji Army'],
	[10, 'Fair Ladies'],
	[11, 'Gan Ning Army'],
	[12, 'Heal Princess'],
	[13, '3 Brave Lords'],
	[14, 'Speed Cavalry'],
	[15, 'Wheel Spears'],
	[16, 'Paralyze Bows'],
	[17, 'Flash Speed'],
	[18, 'Lu Xun Army'],
	[19, 'Jiang Wei Army'],
	[20, 'Heaven Princess'],
	[21, 'Xiahou Dun Army'],
	[22, 'Fire Thunder'],
	[23, 'Chen Gong Army'],
	[24, 'Bitter Lady'],
	[25, 'Wei Yan Army'],
	[26, 'Xun Yu Army'],
	[27, 'Sun Ce Army'],
	[28, 'Outnumber Lady'],
	[29, 'Sima Yi Army'],
	[30, 'Huang Zhong'],
	[31, 'Zhang Lu Army'],
	[32, 'Field Princess'],
	[33, 'Wei-Wu Alliance'],
	[34, 'Pang Tong Army'],
	[35, 'Meteor Princess'],
	[36, 'Jia Xu Army'],
	[37, 'Guan Yu Army'],
	[38, 'Old Veterans'],
	[39, 'Family Trouble'],
	[40, 'Fierce Lords'],
];

// Hard stages (20 stages, DeckNo 62-81, from CDECKHARD.TBL)
const HARD_STAGES: [number, string][] = [
	[1, 'Western Heroes'],
	[2, 'Dragon-Phoenix'],
	[3, 'Sima Yi Couple'],
	[4, 'Jing Rush Army'],
	[5, 'Siege Camp Army'],
	[6, 'Cao Clan Army'],
	[7, 'Wu Emperor'],
	[8, 'Grand General'],
	[9, 'Unrivaled Army'],
	[10, 'Sun Dynasty'],
	[11, 'Ruinous Lady'],
	[12, '4 Fierce Lords'],
	[13, 'Heal Princess+'],
	[14, 'Wu Generals'],
	[15, 'Five Tigers'],
	[16, 'Wei Emperor'],
	[17, 'Hero Couples'],
	[18, 'Grand Princess'],
	[19, 'Tiger-Demon'],
	[20, 'Shu Emperor'],
];

function buildStages(
	stages: [number, string][],
	difficulty: 'Easy' | 'Normal' | 'Hard',
	baseDeckNo: number,
): StageEntry[] {
	return stages.map(([index, name]) => ({
		stageId: `${difficulty}-${String(index).padStart(2, '0')}`,
		deckNo: baseDeckNo + index - 1,
		difficulty,
		index,
		name,
	}));
}

export const STAGE_TABLE: StageEntry[] = [
	...buildStages(EASY_STAGES, 'Easy', 2),
	...buildStages(NORMAL_STAGES, 'Normal', 22),
	...buildStages(HARD_STAGES, 'Hard', 62),
];

/** Stage ID → StageEntry lookup */
export const STAGE_BY_ID: Record<string, StageEntry> = {};

/** DeckNo → Stage ID lookup */
export const DECKNO_TO_STAGE_ID: Record<number, string> = {};

/** Stage ID → DeckNo lookup */
export const STAGE_ID_TO_DECKNO: Record<string, number> = {};

for (const entry of STAGE_TABLE) {
	STAGE_BY_ID[entry.stageId] = entry;
	DECKNO_TO_STAGE_ID[entry.deckNo] = entry.stageId;
	STAGE_ID_TO_DECKNO[entry.stageId] = entry.deckNo;
}

/** All stage IDs */
export const ALL_STAGE_IDS: string[] = STAGE_TABLE.map(e => e.stageId);

/** Stage counts per difficulty */
export const STAGE_COUNTS = {
	Easy: 20,
	Normal: 40,
	Hard: 20,
	Total: 80,
};

/** DeckNo ranges */
export const DECKNO_RANGES = {
	Easy: {start: 2, end: 21},
	Normal: {start: 22, end: 61},
	Hard: {start: 62, end: 81},
};

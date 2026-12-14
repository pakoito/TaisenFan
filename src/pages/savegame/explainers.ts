/**
 * Short, player-facing copy for every editable knob in the save editor.
 *
 * Each entry answers "what does this do and where do I see the effect?"
 * Keep them under ~120 characters so they fit in a one-line hint. Names of
 * screens, menus and labels are the game's own English.
 */

export const EXPLAINERS = {
	// === Difficulty unlocks ===
	normalUnlocked:
		'Makes the DUEL Normal list (40 stages) PLAYABLE (profile 0x455 bit 6). The game sets it once every Easy stage is cleared.',
	hardUnlocked:
		'Makes the DUEL Hard list (20 stages) PLAYABLE (profile 0x455 bit 7). The game sets it once every Normal stage is cleared.',

	// === DUEL per-stage facets (kept DISTINCT) ===
	stageCleared:
		'The stage’s CLEARED flag, explicitly recorded by the game. A stage can be cleared with a best score of 0; this is never inferred from the score.',
	stageScore:
		'Your BEST SCORE on this stage (S Rank is 30000+). Separate from the cleared flag: a high score does not by itself mark the stage cleared.',
	duelStages:
		'Per-stage DUEL records. UNLOCKED (playable) is the difficulty tier above; CLEARED and BEST SCORE are tracked independently per stage.',

	// === Unit Colors (部隊色) ===
	troopColors:
		'Which Unit Colors (部隊色) you can pick under COLORS. Three are always on; the rest come from DUEL all-clears and Matchmaking wins.',

	// === CONQUEST (戦略ノ章) ===
	chapterListed:
		'Shows the chapter in the CONQUEST chapter list (profile 0x455). The game lists it after a clear in the chapter before it. Listing one lists the chapters before it.',
	chapterAlwaysListed:
		'Chapter 1 and the prologue are always in the CONQUEST chapter list.',
	chapterStage3:
		'Offers Part 3 in the chapter’s list of Parts (profile 0x456). The game opens it once Parts 1 and 2 have both been cleared.',
	scenarioClears:
		'Times cleared (クリア回数), shown in the list of Parts. Kept in the campaign save block.',
	scenarioBest:
		'Best score (最高得点), shown in the list of Parts. 5000 until beaten. Kept in the campaign save block.',
	warringStates:
		'The last entry of the CONQUEST chapter list (profile 0x455 bit 5). The game lists it after a clear in Chapter 6.',

	// === Cards / sages ===
	cardsUnlockAll:
		'Treats every Lord Card as owned (1 copy). Browse Deck Building freely.',
	cardQuantity:
		'How many copies of this Lord you own. The game uses copies for trading and deck-building constraints.',
	cardObtained:
		'0 copies, but obtained before: the game keeps that flag when copies run out, and some card lists still show it.',
	sagesUnlockAll:
		'Treats every Sage Card as owned. They appear in Sage Selection.',
	sageLevel:
		'Sage level (1-20). Sage Training raises it with EXP: Tactics and Formation set each effect’s size, Leadership how fast the gauge fills.',

	// === Stats ===
	food: 'EXP (兵糧): spent on Sage Training. Earned after each battle by its Battle Rating, and by clearing CONQUEST stages. Starts at 100.',
	region:
		'Prefecture you chose at first launch (read-only). Stored in the save header; changing it would invalidate the header checksum.',
	offlineRank:
		'Merit (功績値): earned by winning DUEL and wireless battles. Your Rank goes up each time it reaches a set value.',
	onlineRank:
		'Fame (武勇): earned by winning Matchmaking battles over Wi-Fi (max 12,000). Your Title goes up with it.',
	winsLosses:
		'The LOCAL WIN / LOSS / DRAW totals on the PROFILE screen (ローカル対戦).',
	masteryCavalry: 'Horse mastery (0-999): raised by Charges made.',
	masterySpear:
		'Spear mastery (0-999): raised by foes your Spears Thrust down.',
	masteryBow: 'Bow mastery (0-999): raised by foes your Bows shoot down.',
	masteryDefeat: 'Kills mastery (0-999): raised by the Battle Rating’s rank.',
	masterySiege: 'Siege mastery (0-999): raised by the Battle Rating’s rank.',
	masteryDefense:
		'Defense mastery (0-999): raised by the Battle Rating’s rank.',
	masteryDuel: 'Clash mastery (0-999): raised by Clashes won.',

	// === Tutorials ===
	tutorial1: 'Tutorial 1: how to move cards and how battles are won.',
	tutorial2: 'Tutorial 2: how Units fight, die and revive.',
	tutorial3: 'Tutorial 3: unit types and the Horse, Spear and Bow triangle.',
	tutorial4: 'Tutorial 4: Lord Skills and Sage Abilities.',

	// === Achievements ===
	titlesUnlocked:
		'Unlocks all 110 collectible Titles (称号). They show on the PROFILE screen and as a deck banner.',
	campaignEventsUnlocked:
		'Unlocks every entry in the Event Gallery (the CONQUEST cutscenes).',
	selectedTitle:
		'Which Title is currently displayed on your PROFILE. Pick from the unlocked list.',
} as const;

export type ExplainerKey = keyof typeof EXPLAINERS;

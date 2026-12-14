/**
 * Game data types for Sangokushi Taisen Ten.
 * Mirrors gamedata-tools/types.ts for frontend consumption.
 */

import type {ImageKey} from '@/utils/image-catalog';

export const FACTIONS = [
	'Wei',
	'Shu',
	'Wu',
	'Other',
	'LE',
	'DS',
	'EX',
] as const;
export type Faction = (typeof FACTIONS)[number];

export const RARITIES = ['C', 'UC', 'R', 'SR', 'LE'] as const;
export type Rarity = (typeof RARITIES)[number];

export const UNIT_TYPES = ['Spear', 'Horse', 'Bow', 'Sword', 'Ram'] as const;
export type UnitType = (typeof UNIT_TYPES)[number];

export const TRAITS = [
	'Ambush',
	'Undying',
	'Valor',
	'Fence',
	'Charm',
	'Regen',
	'FlyingGeneral',
] as const;
export type Trait = (typeof TRAITS)[number];

/** How a trait reads on the page: the game's names, and Lu Bu's own trait in two words. */
export function traitLabel(trait: string): string {
	return trait === 'FlyingGeneral' ? 'Flying General' : trait;
}

export const ATTRIBUTES = ['Heaven', 'Earth', 'Man'] as const;
export type Attribute = (typeof ATTRIBUTES)[number];

/** A Lord Skill's duration, in the order of the game's TrickTime 0 to 4 (一瞬, 知力時間, 知力短時間, 知力長時間, 撤退するまで). */
export const EFFECT_DURATIONS = [
	'Instant',
	'Scales with INT',
	'Short, scales with INT',
	'Long, scales with INT',
	'Until the Unit dies',
] as const;
export type EffectDuration = (typeof EFFECT_DURATIONS)[number];

export const SAGE_ABILITY_TYPES = ['Tactics', 'Formation'] as const;
export type SageAbilityType = (typeof SAGE_ABILITY_TYPES)[number];

export const DIFFICULTIES = ['Easy', 'Normal', 'Hard'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const SKILL_TARGETS = ['Ally', 'Enemy', 'Both'] as const;
export type SkillTarget = (typeof SKILL_TARGETS)[number];

export const SAGE_RANGE_TYPES = [
	'all',
	'square',
	'square_large',
	'wide_rect',
	'wide_rect_narrow',
	'circle',
] as const;
export type SageRangeType = (typeof SAGE_RANGE_TYPES)[number];

// Lord Card
export type LordCard = {
	cardId: number;
	cardIndex: string;
	sortNo: number;
	name: string;
	nameJapanese: string;
	nameShort: string;
	faction: Faction;
	rarity: Rarity;
	artist: string;
	lore: string;
	battleCry: string;
	victoryCryDuel: string;
	victoryCryBattle: string;
	birthYear: number | null;
	deathYear: number | null;
	cost: number;
	pow: number;
	int: number;
	unitType: UnitType;
	traits: Trait[];
	attribute: Attribute;
	skill: {
		name: string;
		morale: number;
		description: string;
		shortDescription: string;
		duration: EffectDuration;
		range: string;
	};

	// Image keys (for ROM image extraction)
	bustupKey: ImageKey;
	miniBustupKey: ImageKey;
	faceKey: ImageKey;
};

// Sage Ability
export type SageAbility = {
	id: number;
	name: string;
	description: string;
	type: SageAbilityType;
	affinity: Attribute;
	target: SkillTarget;
	range: SageRangeType;
	rangeSize: {x: number; y: number};
	gaugeMax: number;
	chargeTime: number;
};

// Sage Dialogue
export type SageDialogue = {
	greeting1: string;
	greeting2: string;
	greeting3: string;
	goBattleBefore: string;
	goBattle: string;
	training: string;
	trainingExpect: string;
	tokkun: string;
	mockBattle: string;
	hunting: string;
	endTraining: string;
	success: string;
	failed: string;
};

// Sage Card
export type SageCard = {
	cardId: number;
	cardIndex: string;
	sortNo: number;
	name: string;
	nameJapanese: string;
	nameShort: string;
	faction: Faction;
	rarity: Rarity;
	artist: string;
	lore: string;
	battleCry: string;
	birthYear: number | null;
	deathYear: number | null;
	tactics: SageAbility;
	formation: SageAbility;
	dialogue: SageDialogue;

	// Image keys (for ROM image extraction)
	bustupKey: ImageKey;
	faceKey: ImageKey;
};

// Duel Deck
export type DeckLordInfo = {
	cardId: number;
	name: string;
	nameJapanese: string;
	cost: number;
	unitType: UnitType;
	faction: Faction;
	pow: number;
	int: number;
	skillName: string;
	traits: Trait[];
	attribute: Attribute;
};

export type SpecialUnitInfo = {
	cardId: number;
	name: string;
	cost: number;
	pow: number;
	int: number;
	faction: Faction;
};

export type DeckSageInfo = {
	cardId: number;
	name: string;
	nameJapanese: string;
	faction: Faction;
	tacticsName: string;
	formationName: string;
	selectedAbility: 'Tactics' | 'Formation';
	abilityLevel: number;
};

export type DuelDeck = {
	difficulty: Difficulty;
	deckNo: number;
	deckIndex: number;
	name: string;
	description: string;
	totalCost: number;
	stage: number;
	mapType: number;
	grade: number;
	brave: number;
	sage: DeckSageInfo | null;
	lords: DeckLordInfo[];
	lordCount: number;
	specialUnits: SpecialUnitInfo[];
	totalPow: number;
	totalInt: number;
	traitCounts: Record<string, number>;
	attributeCounts: Record<string, number>;
};

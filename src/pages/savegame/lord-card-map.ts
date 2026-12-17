/**
 * Bridge between lords.json (player-facing card data) and the save-tools
 * CARD_TABLE (one row per ownership slot), and the Cards tab's edit of one
 * card's count.
 *
 * A lord finds its row by the game's CardId: lords.json `cardId` is the
 * CARDDATA CardId, which CARD_TABLE keeps as `gameCardId`. The display
 * prefixes do not line up for the special cards: lords.json "LE001" is Jia
 * Xu (CardId 0x9006), CARD_TABLE "LE-01" is Cao Cao (CardId 0x9001); "DS001"
 * is Kuai Yue, "DS-01" is Lady Guo.
 */

import type {
	CardEntry,
	CardQuantity,
	CardTableEntry,
	SaveProfile,
} from '@/save-tools';
import {CARD_BY_GAME_ID} from '@/save-tools/card-table';
import type {LordCard} from '@/types/gamedata';

/** The save-tools card entry (slot, profile key, name) for a lord. */
export function cardTableEntryForLord(
	lord: LordCard,
): CardTableEntry | undefined {
	return CARD_BY_GAME_ID[lord.cardId];
}

/**
 * The lord's profile key (CARD_TABLE `cardId`). A lord with no row gets a
 * key the codec never writes, so editing it changes no slot.
 */
export function cardIdForLord(lord: LordCard): string {
	return (
		cardTableEntryForLord(lord)?.cardId ?? `CardId-${lord.cardId.toString(16)}`
	);
}

/**
 * Mutate the profile so the given card has `qty` copies. The `unlockAll`
 * shorthand ("1 copy each") becomes explicit entries, one per lord, before a
 * single card diverges from it.
 */
export function setCardQuantity(
	draft: SaveProfile,
	allLords: LordCard[],
	cardId: string,
	qty: CardQuantity,
	displayName: string,
): void {
	if (draft.cards.unlockAll) {
		const explicit: Record<string, CardEntry> = {};
		for (const lord of allLords) {
			explicit[cardIdForLord(lord)] = {quantity: 1, name: lord.name};
		}
		draft.cards = {cards: explicit};
	}
	// Keep the entry's save flags: a card at 0 copies stays listed while it
	// has any (the codec then writes them back unchanged).
	const prev = draft.cards.cards[cardId];
	if (qty === 0 && !prev?.flags) {
		delete draft.cards.cards[cardId];
	} else {
		draft.cards.cards[cardId] = {...prev, name: displayName, quantity: qty};
	}
}

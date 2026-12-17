/**
 * Card lookup table: one row per lord card, with its save slot.
 *
 * `no` is the card's ownership slot, profile 0x52 + no. It is the `No`
 * column of CARDDATA and CARDLIB, not the record's position in the file:
 * the game holds CARDDATA in `No` order in RAM and indexes the ownership
 * array by that position (the deck builder's loop at ov001 0x0211F42C, the
 * Card Gallery's counts). The two differ for 152 records, e.g. 魏006 (CardId
 * 0x1006) is record 6 but No 7.
 *
 * `gameCardId` is the CARDDATA CardId, the `cardId` of public/data/lords.json:
 * the key that matches a lord to its row.
 *
 * `cardId` is the readable key of the editor's profile (SaveProfile.cards):
 *   Wei-001, Shu-019, Wu-009, Han-031  the CardIdx (魏001, 蜀019, 呉009, 群031);
 *   LE-01 .. LE-12                     the CardId 0x9001 .. 0x9012, not the
 *                                      CardIdx (LE-01 is Cao Cao, LE011);
 *   DS-01 .. DS-31                     the place among the playable B-cards in
 *                                      CardId order (DS-13 is Kuai Yue, DS001);
 *                                      06, 07, 08, 10, 11, 12 are the EX cards;
 *   EX-08 .. EX-17                     the CardIdx (Ex.008 .. Ex.017).
 * Only the CardIdx keys agree with a lord's `cardIndex`; match by
 * `gameCardId`.
 *
 * Generated from translation/tbl/translations/cardlib.json and carddata.json:
 * the 192 playable lords, one row per slot.
 */

export type Faction = 'Wei' | 'Shu' | 'Wu' | 'Han' | 'LE' | 'DS' | 'EX';

export type CardEntry = {
	no: number; // Ownership slot: profile 0x52 + no (the CARDDATA No column)
	cardId: string; // Readable profile key: "Wei-001", "LE-01", "DS-13", "EX-08"
	faction: Faction;
	name: string; // English name
	gameCardId: number; // CARDDATA CardId, as lords.json cardId: 0x1001, 0xB016
};

// [no, cardId, faction, name, gameCardId]
const RAW: [number, string, Faction, string, number][] = [
	// Wei (魏) - 39 cards
	[1, 'Wei-001', 'Wei', 'Yu Jin', 0x10_01],
	[2, 'Wei-002', 'Wei', 'Wang Yi', 0x10_02],
	[3, 'Wei-003', 'Wei', 'Jia Xu', 0x10_03],
	[4, 'Wei-004', 'Wei', 'Guo Jia', 0x10_04],
	[5, 'Wei-005', 'Wei', 'Lady Guo', 0x10_05],
	[7, 'Wei-006', 'Wei', 'Yue Jin', 0x10_06],
	[8, 'Wei-007', 'Wei', 'Xiahou Yuan', 0x10_07],
	[13, 'Wei-008', 'Wei', 'Xiahou Yuan', 0x10_08],
	[6, 'Wei-009', 'Wei', 'Xiahou Dun', 0x10_09],
	[9, 'Wei-010', 'Wei', 'Xiahou Dun', 0x10_10],
	[10, 'Wei-011', 'Wei', 'Niu Jin', 0x10_11],
	[11, 'Wei-012', 'Wei', 'Xu Chu', 0x10_12],
	[12, 'Wei-013', 'Wei', 'Cai Wenji', 0x10_13],
	[30, 'Wei-014', 'Wei', 'Cai Mao', 0x10_14],
	[14, 'Wei-015', 'Wei', 'Sima Yi', 0x10_15],
	[15, 'Wei-016', 'Wei', 'Xun Yu', 0x10_16],
	[16, 'Wei-017', 'Wei', 'Xun You', 0x10_17],
	[17, 'Wei-018', 'Wei', 'Zhong Hui', 0x10_18],
	[18, 'Wei-019', 'Wei', 'Xu Huang', 0x10_19],
	[19, 'Wei-020', 'Wei', 'Lady Zhen', 0x10_20],
	[20, 'Wei-021', 'Wei', 'Cao Hong', 0x10_21],
	[31, 'Wei-022', 'Wei', 'Cao Ang', 0x10_22],
	[22, 'Wei-023', 'Wei', 'Cao Zhang', 0x10_23],
	[23, 'Wei-024', 'Wei', 'Cao Zhi', 0x10_24],
	[24, 'Wei-025', 'Wei', 'Cao Ren', 0x10_25],
	[25, 'Wei-026', 'Wei', 'Cao Cao', 0x10_26],
	[26, 'Wei-027', 'Wei', 'Cao Pi', 0x10_27],
	[27, 'Wei-028', 'Wei', 'Zhang He', 0x10_28],
	[28, 'Wei-029', 'Wei', 'Zhang Chunhua', 0x10_29],
	[29, 'Wei-030', 'Wei', 'Zhang Liao', 0x10_30],
	[32, 'Wei-031', 'Wei', 'Cheng Yu', 0x10_31],
	[33, 'Wei-032', 'Wei', 'Dian Wei', 0x10_32],
	[34, 'Wei-033', 'Wei', 'Deng Ai', 0x10_33],
	[35, 'Wei-034', 'Wei', 'Lady Bian', 0x10_34],
	[36, 'Wei-035', 'Wei', 'Pang De', 0x10_35],
	[37, 'Wei-036', 'Wei', 'Man Chong', 0x10_36],
	[21, 'Wei-037', 'Wei', 'Yang Hu', 0x10_37],
	[38, 'Wei-038', 'Wei', 'Li Dian', 0x10_38],
	[39, 'Wei-039', 'Wei', 'Liu Ye', 0x10_39],

	// Shu (蜀) - 40 cards
	[40, 'Shu-001', 'Shu', 'Yi Ji', 0x50_01],
	[41, 'Shu-002', 'Shu', 'Wang Ping', 0x50_02],
	[42, 'Shu-003', 'Shu', 'Xiahou Yueji', 0x50_03],
	[74, 'Shu-004', 'Shu', 'Guan Yu', 0x50_04],
	[44, 'Shu-005', 'Shu', 'Guan Yu', 0x50_05],
	[45, 'Shu-006', 'Shu', 'Guan Yinping', 0x50_06],
	[47, 'Shu-007', 'Shu', 'Lady Gan', 0x50_07],
	[48, 'Shu-008', 'Shu', 'Guan Ping', 0x50_08],
	[49, 'Shu-009', 'Shu', 'Jian Yong', 0x50_09],
	[50, 'Shu-010', 'Shu', 'Wei Yan', 0x50_10],
	[159, 'Shu-011', 'Shu', 'Wei Yan', 0x50_11],
	[51, 'Shu-012', 'Shu', 'Jiang Wei', 0x50_12],
	[52, 'Shu-013', 'Shu', 'Yan Yan', 0x50_13],
	[69, 'Shu-014', 'Shu', 'Wu Yi', 0x50_14],
	[53, 'Shu-015', 'Shu', 'Huang Yueying', 0x50_15],
	[55, 'Shu-016', 'Shu', 'Huang Zhong', 0x50_16],
	[54, 'Shu-017', 'Shu', 'Huang Zhong', 0x50_17],
	[56, 'Shu-018', 'Shu', 'Zhou Cang', 0x50_18],
	[58, 'Shu-019', 'Shu', 'Zhuge Liang', 0x50_19],
	[59, 'Shu-020', 'Shu', 'Xu Shu', 0x50_20],
	[60, 'Shu-021', 'Shu', 'Sun Ren', 0x50_21],
	[61, 'Shu-022', 'Shu', 'Zhao Yun', 0x50_22],
	[46, 'Shu-023', 'Shu', 'Zhao Yun', 0x50_23],
	[62, 'Shu-024', 'Shu', 'Zhang Song', 0x50_24],
	[63, 'Shu-025', 'Shu', 'Zhang Fei', 0x50_25],
	[76, 'Shu-026', 'Shu', 'Zhang Fei', 0x50_26],
	[64, 'Shu-027', 'Shu', 'Zhao Lei', 0x50_27],
	[65, 'Shu-028', 'Shu', 'Ma Su', 0x50_28],
	[66, 'Shu-029', 'Shu', 'Ma Dai', 0x50_29],
	[67, 'Shu-030', 'Shu', 'Ma Chao', 0x50_30],
	[43, 'Shu-031', 'Shu', 'Ma Chao', 0x50_31],
	[68, 'Shu-032', 'Shu', 'Ma Liang', 0x50_32],
	[70, 'Shu-033', 'Shu', 'Lady Mi', 0x50_33],
	[71, 'Shu-034', 'Shu', 'Fa Zheng', 0x50_34],
	[72, 'Shu-035', 'Shu', 'Pang Tong', 0x50_35],
	[73, 'Shu-036', 'Shu', 'Meng Da', 0x50_36],
	[57, 'Shu-037', 'Shu', 'Liu Bei', 0x50_37],
	[75, 'Shu-038', 'Shu', 'Liu Bei', 0x50_38],
	[77, 'Shu-039', 'Shu', 'Liu Feng', 0x50_39],
	[78, 'Shu-040', 'Shu', 'Liao Hua', 0x50_40],

	// Wu (呉) - 39 cards
	[80, 'Wu-001', 'Wu', 'Kan Ze', 0x30_01],
	[81, 'Wu-002', 'Wu', 'Han Dang', 0x30_02],
	[160, 'Wu-003', 'Wu', 'Gan Ning', 0x30_03],
	[82, 'Wu-004', 'Wu', 'Gan Ning', 0x30_04],
	[83, 'Wu-005', 'Wu', 'Yu Fan', 0x30_05],
	[84, 'Wu-006', 'Wu', 'Huang Gai', 0x30_06],
	[86, 'Wu-007', 'Wu', 'Lady Wu', 0x30_07],
	[87, 'Wu-008', 'Wu', 'Zhou Tai', 0x30_08],
	[88, 'Wu-009', 'Wu', 'Zhou Yu', 0x30_09],
	[89, 'Wu-010', 'Wu', 'Zhu Huan', 0x30_10],
	[90, 'Wu-011', 'Wu', 'Zhu Zhi', 0x30_11],
	[91, 'Wu-012', 'Wu', 'Xiao Qiao', 0x30_12],
	[92, 'Wu-013', 'Wu', 'Jiang Qin', 0x30_13],
	[94, 'Wu-014', 'Wu', 'Zhuge Jin', 0x30_14],
	[95, 'Wu-015', 'Wu', 'Xu Sheng', 0x30_15],
	[96, 'Wu-016', 'Wu', 'Zu Mao', 0x30_16],
	[79, 'Wu-017', 'Wu', 'Sun Huan', 0x30_17],
	[97, 'Wu-018', 'Wu', 'Sun Jian', 0x30_18],
	[98, 'Wu-019', 'Wu', 'Sun Quan', 0x30_19],
	[85, 'Wu-020', 'Wu', 'Sun Ce', 0x30_20],
	[99, 'Wu-021', 'Wu', 'Sun Ce', 0x30_21],
	[100, 'Wu-022', 'Wu', 'Sun Ren', 0x30_22],
	[101, 'Wu-023', 'Wu', 'Da Qiao', 0x30_23],
	[102, 'Wu-024', 'Wu', 'Taishi Ci', 0x30_24],
	[93, 'Wu-025', 'Wu', 'Taishi Ci', 0x30_25],
	[103, 'Wu-026', 'Wu', 'Zhang Hong', 0x30_26],
	[104, 'Wu-027', 'Wu', 'Zhang Zhao', 0x30_27],
	[106, 'Wu-028', 'Wu', 'Chen Wu', 0x30_28],
	[107, 'Wu-029', 'Wu', 'Cheng Pu', 0x30_29],
	[108, 'Wu-030', 'Wu', 'Ding Feng', 0x30_30],
	[109, 'Wu-031', 'Wu', 'Dong Xi', 0x30_31],
	[110, 'Wu-032', 'Wu', 'Pan Zhang', 0x30_32],
	[105, 'Wu-033', 'Wu', 'Lu Kang', 0x30_33],
	[111, 'Wu-034', 'Wu', 'Lu Xun', 0x30_34],
	[112, 'Wu-035', 'Wu', 'Ling Cao', 0x30_35],
	[113, 'Wu-036', 'Wu', 'Ling Tong', 0x30_36],
	[114, 'Wu-037', 'Wu', 'Lu Fan', 0x30_37],
	[115, 'Wu-038', 'Wu', 'Lu Meng', 0x30_38],
	[116, 'Wu-039', 'Wu', 'Lu Su', 0x30_39],

	// Han/Rogue (群) - 31 cards
	[117, 'Han-001', 'Han', 'Yu Ji', 0x70_01],
	[118, 'Han-002', 'Han', 'Yuan Shu', 0x70_02],
	[119, 'Han-003', 'Han', 'Jia Xu', 0x70_03],
	[120, 'Han-004', 'Han', 'Hua Xiong', 0x70_04],
	[121, 'Han-005', 'Han', 'Ji Ling', 0x70_05],
	[122, 'Han-006', 'Han', 'Yan', 0x70_06],
	[123, 'Han-007', 'Han', 'Gao Shun', 0x70_07],
	[124, 'Han-008', 'Han', 'Gongsun Zan', 0x70_08],
	[135, 'Han-009', 'Han', 'Hu Cheer', 0x70_09],
	[161, 'Han-010', 'Han', 'Zuo Ci', 0x70_10],
	[125, 'Han-011', 'Han', 'Lady Zou', 0x70_11],
	[126, 'Han-012', 'Han', 'Zhang Jiao', 0x70_12],
	[127, 'Han-013', 'Han', 'Zhang Xun', 0x70_13],
	[136, 'Han-014', 'Han', 'Zhang Xiu', 0x70_14],
	[128, 'Han-015', 'Han', 'Diao Chan', 0x70_15],
	[130, 'Han-016', 'Han', 'Zhang Liao', 0x70_16],
	[131, 'Han-017', 'Han', 'Zhang Liang', 0x70_17],
	[132, 'Han-018', 'Han', 'Zhang Lu', 0x70_18],
	[133, 'Han-019', 'Han', 'Chen Gong', 0x70_19],
	[134, 'Han-020', 'Han', 'Chen Lan', 0x70_20],
	[129, 'Han-021', 'Han', 'Cheng Yuanzhi', 0x70_21],
	[137, 'Han-022', 'Han', 'Dong Zhuo', 0x70_22],
	[138, 'Han-023', 'Han', 'Dong Bai', 0x70_23],
	[139, 'Han-024', 'Han', 'Pei Yuanshao', 0x70_24],
	[141, 'Han-025', 'Han', 'Ma Yuanyi', 0x70_25],
	[140, 'Han-026', 'Han', 'Yang Hong', 0x70_26],
	[142, 'Han-027', 'Han', 'Lei Bo', 0x70_27],
	[143, 'Han-028', 'Han', 'Li Guo', 0x70_28],
	[144, 'Han-029', 'Han', 'Li Ru', 0x70_29],
	[145, 'Han-030', 'Han', 'Lu Lingqi', 0x70_30],
	[146, 'Han-031', 'Han', 'Lu Bu', 0x70_31],

	// LE (Legend) - 12 cards
	[157, 'LE-01', 'LE', 'Cao Cao', 0x90_01],
	[151, 'LE-02', 'LE', 'Xiahou Dun', 0x90_02],
	[150, 'LE-03', 'LE', 'Xiahou Yuan', 0x90_03],
	[153, 'LE-04', 'LE', 'Xun Yu', 0x90_04],
	[148, 'LE-05', 'LE', 'Guo Jia', 0x90_05],
	[147, 'LE-06', 'LE', 'Jia Xu', 0x90_06],
	[158, 'LE-07', 'LE', 'Zhang Liao', 0x90_07],
	[149, 'LE-08', 'LE', 'Yue Jin', 0x90_08],
	[152, 'LE-09', 'LE', 'Xu Chu', 0x90_09],
	[155, 'LE-10', 'LE', 'Xu Huang', 0x90_10],
	[154, 'LE-11', 'LE', 'Xun You', 0x90_11],
	[156, 'LE-12', 'LE', 'Cao Ren', 0x90_12],

	// DS (DS-exclusive) - 25 cards
	[198, 'DS-01', 'DS', 'Lady Guo', 0xb0_01],
	[199, 'DS-02', 'DS', 'Lady Gan', 0xb0_02],
	[200, 'DS-03', 'DS', 'Ma Dai', 0xb0_03],
	[201, 'DS-04', 'DS', 'Diao Chan', 0xb0_04],
	[202, 'DS-05', 'DS', 'Chunyu Qiong', 0xb0_05],
	[208, 'DS-09', 'DS', 'Cao Pi', 0xb0_11],
	[213, 'DS-13', 'DS', 'Kuai Yue', 0xb0_16],
	[214, 'DS-14', 'DS', 'Xiahou Yuan', 0xb0_17],
	[215, 'DS-15', 'DS', 'Guan Yu', 0xb0_18],
	[216, 'DS-16', 'DS', 'Jiang Wei', 0xb0_19],
	[217, 'DS-17', 'DS', 'Huang Yueying', 0xb0_20],
	[218, 'DS-18', 'DS', 'Gongsun Zan', 0xb0_21],
	[219, 'DS-19', 'DS', 'Sima Yi', 0xb0_22],
	[220, 'DS-20', 'DS', 'Zhou Cang', 0xb0_23],
	[221, 'DS-21', 'DS', 'Xiao Qiao', 0xb0_24],
	[222, 'DS-22', 'DS', 'Cao Zhang', 0xb0_25],
	[223, 'DS-23', 'DS', 'Sun Ren', 0xb0_26],
	[224, 'DS-24', 'DS', 'Taishi Ci', 0xb0_27],
	[225, 'DS-25', 'DS', 'Zhang Fei', 0xb0_28],
	[226, 'DS-26', 'DS', 'Ma Liang', 0xb0_29],
	[227, 'DS-27', 'DS', 'Lu Xun', 0xb0_30],
	[228, 'DS-28', 'DS', 'Yue Jin', 0xb0_31],
	[229, 'DS-29', 'DS', 'Jiang Wei', 0xb0_32],
	[230, 'DS-30', 'DS', 'Sun Ren', 0xb0_33],
	[231, 'DS-31', 'DS', 'Lu Lingqi', 0xb0_34],

	// EX (Extra) - 6 cards
	[203, 'EX-08', 'EX', 'Ling Tong', 0xb0_06],
	[204, 'EX-13', 'EX', 'Zhao Yun', 0xb0_07],
	[205, 'EX-14', 'EX', 'Dian Wei', 0xb0_08],
	[210, 'EX-15', 'EX', 'Wang Yi', 0xb0_13],
	[211, 'EX-16', 'EX', 'Xu Chu', 0xb0_14],
	[212, 'EX-17', 'EX', 'Xu Huang', 0xb0_15],
];

export const CARD_TABLE: CardEntry[] = RAW.map(
	([no, cardId, faction, name, gameCardId]) => ({
		no,
		cardId,
		faction,
		name,
		gameCardId,
	}),
);

/** cardId → No lookup (e.g., "Wei-026" → 25) */
export const CARD_ID_TO_NO: Record<string, number> = {};

/** No → cardId lookup (e.g., 25 → "Wei-026") */
export const CARD_NO_TO_ID: Record<number, string> = {};

/** cardId → CardEntry lookup */
export const CARD_BY_ID: Record<string, CardEntry> = {};

/** CARDDATA CardId (lords.json cardId) → CardEntry lookup (0x9006 → LE-06) */
export const CARD_BY_GAME_ID: Record<number, CardEntry> = {};

for (const entry of CARD_TABLE) {
	CARD_ID_TO_NO[entry.cardId] = entry.no;
	CARD_NO_TO_ID[entry.no] = entry.cardId;
	CARD_BY_ID[entry.cardId] = entry;
	CARD_BY_GAME_ID[entry.gameCardId] = entry;
}

// Total card slots in save file (includes dummy entries)
export const CARD_TOTAL_SLOTS = 232;

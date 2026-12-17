import {Link} from 'react-router';
import {PageHead} from '@/components/PageHead';
import {ScreenshotGallery} from '@/components/ScreenshotGallery';
import {SCREENSHOTS} from '@/lib/screenshots';

/** This version: the lettering drawn into the game's pictures. */
const WHATS_NEW: readonly string[] = [
	"The lettering in the game's pictures is English now, drawn in pixel fonts made for this patch: menus, screen titles and 35 round buttons.",
	'Battles: the board, the line-up before a fight, the placement prompts and the labels of the live battle.',
	'Results and mastery: KILLS, EXP and the score page, the MASTERY screen and all 56 mastery titles.',
	'The Card Gallery and Deck Building: headers, tabs, sort labels, the Heaven, Earth and Man icons, and all 212 card names of the gallery.',
	"The DUELS list with its EASY, NORMAL and HARD medallions, the sage's training panel, and the CONQUEST map's gold, regions, goals and faction labels.",
	"Card names: the plates under the cards in battle and on the CONQUEST map, and over your units, show the lords' names instead of two initials, and the card build and the deck pickers spell them out in mixed case.",
	"The Card Gallery's card backs: the profile, stats and skill labels, and every card's name plate, redrawn on its side with the courtesy name in pinyin and the red epithet in English. The deck editor's sage select takes the same labels.",
	"CONQUEST's month-start overview: REGIONS, COST and LORDS for every army, the INCOME, SPOILS, LOSSES, DEFENSE BONUS and EDICT BONUS pop-ups, and the armies' names in English in the messages and line-ups. A campaign begun on an older version keeps its old army names until its next stage.",
	"After a battle: the sage's advice after a loss, the class cards from NOVICE CLASS to SHOGUN CLASS with MERIT and FAME, and the booster pack's prompt when you open a pack.",
	'Stability: the patch now packs the game files exactly as the game reads them. A slip in that packing could corrupt memory when certain pictures loaded, and caused freezes and a crash in our test builds.',
];

export function Home() {
	return (
		<>
			<PageHead title='Home' />

			{/* Hero — Embrace the Void */}
			<section className='py-20 text-center'>
				<h1 className='mb-4 font-black text-5xl text-gold tracking-tight md:text-7xl'>
					三国志大戦
					<span className='text-cinnabar-light'>天</span>
				</h1>
				<p className='mb-2 font-serif text-text-muted text-xl tracking-wide'>
					Sangokushi Taisen Ten
				</p>
				<div className='brushstroke-sep mx-auto my-6 max-w-xs' />
				<p className='mx-auto max-w-lg text-text-faint leading-relaxed'>
					A fan translation patch for the Nintendo DS real-time strategy card
					game set in the Three Kingdoms era of China. Menus, cards, skills,
					cutscenes, guides, and the lettering drawn into the game's pictures,
					all in English.
				</p>
			</section>

			{/* Cartridge loader prompt */}
			<section className='mx-auto mb-20 max-w-2xl'>
				<div className='gold-stroke bg-surface-high p-8 text-center'>
					<h2 className='mb-4 font-black font-serif text-gold text-lg uppercase tracking-widest'>
						Load Your Cartridge
					</h2>
					<p className='mb-2 text-sm text-text-faint'>
						Use the cartridge slot in the top-right corner to load your original
						Japanese game cartridge. Portraits will appear across the site and
						you can download the English translation patch.
					</p>
					<p className='text-text-dim text-xs'>
						Everything runs locally in your browser. Nothing is uploaded.
					</p>
				</div>
			</section>

			{/* What's New — this version */}
			<section className='mx-auto mb-20 max-w-3xl'>
				<InscriptionHeader>What's New</InscriptionHeader>
				<div className='chronicle-scroll mt-8 bg-surface-low p-6'>
					<p className='mb-4 font-serif text-gold-dim'>
						The picture update: the words drawn into the game's pictures, which
						text patches cannot reach, now read in English.
					</p>
					<ul className='flex flex-col gap-3 text-sm text-text-muted leading-relaxed'>
						{WHATS_NEW.map(item => (
							<li className='flex gap-3' key={item}>
								<span aria-hidden='true' className='text-cinnabar-light'>
									◆
								</span>
								<span>{item}</span>
							</li>
						))}
					</ul>
					<p className='mt-4 text-text-dim text-xs'>
						Still in Japanese: the rank plates, the town and chapter plates of
						the CONQUEST map, the lettering on the card fronts, and a few
						screens we have not reached yet. The card backs keep the courtesy
						names' readings and the artists' names in Japanese on purpose.
					</p>
				</div>
			</section>

			{/* Screenshots — before / after */}
			{SCREENSHOTS.length > 0 ? (
				<section className='mx-auto mb-20 max-w-6xl'>
					<InscriptionHeader>Screenshots</InscriptionHeader>
					<p className='mx-auto mt-6 mb-10 max-w-lg text-center text-sm text-text-faint'>
						Tap a screenshot, or press Before, to see the same screens before
						this update.
					</p>
					<ScreenshotGallery shots={SCREENSHOTS} />
				</section>
			) : null}

			{/* What's Translated */}
			<section className='mx-auto mb-20 max-w-3xl'>
				<InscriptionHeader>What's Translated</InscriptionHeader>
				<h3 className='mt-8 text-center font-sans text-text-dim text-xs uppercase tracking-wider'>
					Text
				</h3>
				<div className='mt-4 grid grid-cols-2 gap-6 md:grid-cols-4'>
					<StatBlock label='Lord Cards' value='192 Lords' />
					<StatBlock label='Sage Cards' value='20 Sages' />
					<StatBlock label='Cutscenes & Tutorials' value='200 Scripts' />
					<StatBlock label='Menu Text' value='460 Strings' />
				</div>
				<div className='mt-6 grid grid-cols-2 gap-6 md:grid-cols-4'>
					<StatBlock label='Skill Descriptions' value='All 192' />
					<StatBlock label='CONQUEST' value='6 Chapters' />
					<StatBlock label='DUEL' value='80 CPU Decks' />
					<StatBlock label='Glossary' value='92 Topics' />
					<StatBlock label='Wi-Fi & Wireless' value='48 Messages' />
				</div>
				<h3 className='mt-10 text-center font-sans text-text-dim text-xs uppercase tracking-wider'>
					Pictures
				</h3>
				<p className='mt-2 text-center text-sm text-text-faint'>
					1,735 pictures redrawn in English, in fonts drawn for this game.
				</p>
				<div className='mt-4 grid grid-cols-2 gap-6 md:grid-cols-4'>
					<StatBlock label='Menus & Titles' value='23 Rows · 31 Titles' />
					<StatBlock label='Round Buttons' value='35 Buttons' />
					<StatBlock label='Battle Screens' value='Board & Line-up' />
					<StatBlock label='Results & Mastery' value='96 Mastery Titles' />
				</div>
				<div className='mt-6 grid grid-cols-2 gap-6 md:grid-cols-4'>
					<StatBlock label='Card Gallery' value='212 Card Names' />
					<StatBlock label='Name Plates' value='1,447 Plates' />
					<StatBlock label='DUELS List' value='Easy · Normal · Hard' />
					<StatBlock label='CONQUEST Map' value='Gold · Regions · Goals' />
					<StatBlock label='Card Backs' value='93 Epithets' />
					<StatBlock label='After Battle' value='Class Cards' />
				</div>
			</section>

			{/* Game Data */}
			<section className='mx-auto mb-20 max-w-3xl'>
				<InscriptionHeader>Game Data</InscriptionHeader>
				<div className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-3'>
					<DataLink
						description='Stats, skills, traits, and lore for all 192 warriors.'
						title='Lord Cards'
						to='/gamedata/lords'
					/>
					<DataLink
						description='20 Sages with Tactics and Formation Abilities.'
						title='Sage Cards'
						to='/gamedata/sages'
					/>
					<DataLink
						description='80 CPU decks across Easy, Normal, and Hard.'
						title='DUEL Decks'
						to='/gamedata/decks'
					/>
				</div>
			</section>

			{/* Guides */}
			<section className='mx-auto mb-20 max-w-3xl'>
				<InscriptionHeader>Guides</InscriptionHeader>
				<div className='mt-8 grid grid-cols-1 gap-6 md:grid-cols-2'>
					<DataLink
						description='Factions, units, mechanics, and terminology.'
						title="Beginner's Guide"
						to='/guides/beginners'
					/>
					<DataLink
						description='How to think about and play matches.'
						title='Tactics Guide'
						to='/guides/tactics'
					/>
					<DataLink
						description='DUEL mode stages, scoring, and rewards.'
						title='DUEL Guide'
						to='/guides/duel'
					/>
					<DataLink
						description='All 6 chapters plus Warring States mode.'
						title='CONQUEST Walkthrough'
						to='/guides/conquest'
					/>
				</div>
				<div className='mt-4 text-center'>
					<Link
						className='font-sans text-text-faint text-xs uppercase tracking-wider hover:text-gold'
						to='/guides'
					>
						View all 8 guides →
					</Link>
				</div>
			</section>

			{/* About — Chronicle Scroll */}
			<section className='mx-auto mb-20 max-w-3xl'>
				<InscriptionHeader>About the Game</InscriptionHeader>
				<div className='chronicle-scroll mt-8 bg-surface-low p-6 text-sm text-text-muted leading-relaxed'>
					<p className='mb-4'>
						<strong className='text-gold-dim'>Sangokushi Taisen Ten</strong>{' '}
						(三国志大戦・天) is the Nintendo DS adaptation of SEGA's popular
						arcade card game. Command legendary Three Kingdoms heroes in
						real-time tactical battles. Place cards on the touch screen,
						maneuver units, and activate devastating skills to breach the enemy
						castle.
					</p>
					<p className='mb-4'>
						The game features a 6-chapter campaign, 80 DUEL stages across 3
						difficulties, 192 Lord Cards across 4 factions (Wei, Shu, Wu, and
						Rogue), 20 Sage Cards, and deep deck-building mechanics with an
						8-cost system.
					</p>
					<p>
						Originally released only in Japan, this fan translation project
						makes the full game accessible to English-speaking players for the
						first time.
					</p>
				</div>
			</section>
		</>
	);
}

/* ======================================================================== */
/* Inscription Header — gold text, cinnabar underline                       */
/* ======================================================================== */

function InscriptionHeader({children}: {children: string}) {
	return (
		<div className='text-center'>
			<h2 className='font-bold font-serif text-gold text-sm uppercase tracking-[0.2em]'>
				{children}
			</h2>
			<div className='mx-auto mt-2 h-0.5 w-12 bg-cinnabar' />
		</div>
	);
}

/* ======================================================================== */
/* Stat Block — tonal lift, no borders                                     */
/* ======================================================================== */

function StatBlock({label, value}: {label: string; value: string}) {
	return (
		<div className='bg-surface-high p-4 text-center'>
			<div className='font-bold font-serif text-gold text-lg'>{value}</div>
			<div className='mt-1 font-sans text-text-dim text-xs uppercase tracking-wider'>
				{label}
			</div>
		</div>
	);
}

/* ======================================================================== */
/* Data Link — tonal layering with gold hover                              */
/* ======================================================================== */

function DataLink({
	to,
	title,
	description,
}: {
	to: string;
	title: string;
	description: string;
}) {
	return (
		<Link
			className='group bg-surface-high p-5 transition-colors duration-150 hover:bg-surface-highest'
			to={to}
		>
			<h3 className='mb-2 font-bold font-serif text-text group-hover:text-gold'>
				{title}
			</h3>
			<p className='text-sm text-text-faint'>{description}</p>
			<div className='mt-3 font-sans text-cinnabar-light text-xs uppercase tracking-wider opacity-0 transition-opacity duration-150 group-hover:opacity-100'>
				View →
			</div>
		</Link>
	);
}

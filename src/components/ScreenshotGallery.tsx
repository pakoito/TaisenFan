import {useCallback, useState} from 'react';
import {
	type Screenshot,
	SHOT_HEIGHT,
	SHOT_WIDTH,
	screenshotUrls,
} from '@/lib/screenshots';
import {cn} from '@/lib/utils';

/**
 * Before / after pairs. Each shot shows "after" first; the shot itself and the
 * Before / After buttons switch it. The pictures are drawn at a whole-number
 * scale with hard pixels: 1× on a phone, 2× from the `sm` breakpoint up.
 * "After" loads lazily, "before" only once a visitor points at or focuses the
 * shot or its buttons, so a switch is usually instant. "Before" lies over
 * "after", so until it has loaded "after" shows through. The first `initial`
 * pairs show at once; a button shows the rest.
 */
export function ScreenshotGallery({
	shots,
	initial = 6,
}: {
	shots: readonly Screenshot[];
	initial?: number;
}) {
	const [showAll, setShowAll] = useState(false);
	const toggleAll = useCallback(() => {
		setShowAll(all => !all);
	}, []);
	const shown = showAll ? shots : shots.slice(0, initial);
	const hidden = shots.length - initial;

	return (
		<div className='flex flex-col items-center gap-12'>
			<ul className='grid grid-cols-1 justify-items-center gap-x-10 gap-y-14 xl:grid-cols-2'>
				{shown.map(shot => (
					<li key={shot.slug}>
						<ScreenshotPair shot={shot} />
					</li>
				))}
			</ul>
			{hidden > 0 ? (
				<button
					aria-expanded={showAll}
					className='border border-border px-5 py-2 font-sans text-gold text-xs uppercase tracking-wider transition-colors duration-150 hover:bg-surface-high'
					onClick={toggleAll}
					type='button'
				>
					{showAll
						? 'Show fewer screenshots'
						: `Show all ${shots.length} screenshots`}
				</button>
			) : null}
		</div>
	);
}

function ScreenshotPair({shot}: {shot: Screenshot}) {
	const [showBefore, setShowBefore] = useState(false);
	const [beforeWanted, setBeforeWanted] = useState(false);

	const wantBefore = useCallback(() => {
		setBeforeWanted(true);
	}, []);
	const toggle = useCallback(() => {
		setBeforeWanted(true);
		setShowBefore(shown => !shown);
	}, []);
	const pickAfter = useCallback(() => {
		setShowBefore(false);
	}, []);
	const pickBefore = useCallback(() => {
		setBeforeWanted(true);
		setShowBefore(true);
	}, []);

	return (
		<figure className='flex w-[256px] flex-col gap-3 sm:w-[512px]'>
			<ShotPicture
				beforeWanted={beforeWanted}
				onPoint={wantBefore}
				onToggle={toggle}
				shot={shot}
				showBefore={showBefore}
			/>
			<figcaption className='flex flex-col gap-2'>
				<div className='flex items-baseline justify-between gap-4'>
					<h3 className='font-bold font-serif text-gold'>{shot.title}</h3>
					<div className='flex shrink-0 font-sans text-xs uppercase tracking-wider'>
						<SwitchButton
							label='Before'
							onPick={pickBefore}
							onPoint={wantBefore}
							pressed={showBefore}
						/>
						<SwitchButton
							label='After'
							onPick={pickAfter}
							onPoint={wantBefore}
							pressed={!showBefore}
						/>
					</div>
				</div>
				<p className='text-sm text-text-faint leading-relaxed'>
					{shot.caption}
				</p>
			</figcaption>
		</figure>
	);
}

const PICTURE =
	'absolute inset-0 h-full w-full [image-rendering:pixelated] transition-opacity duration-150';

function ShotPicture({
	shot,
	showBefore,
	beforeWanted,
	onToggle,
	onPoint,
}: {
	shot: Screenshot;
	showBefore: boolean;
	beforeWanted: boolean;
	onToggle: () => void;
	onPoint: () => void;
}) {
	const urls = screenshotUrls(shot.slug);
	const now = showBefore ? 'before' : 'after';
	const other = showBefore ? 'after' : 'before';
	return (
		<button
			aria-label={`${shot.title}: showing ${now}. Switch to ${other}.`}
			className='relative block aspect-[2/3] w-full cursor-pointer bg-surface-dim outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold'
			onClick={onToggle}
			onFocus={onPoint}
			onPointerEnter={onPoint}
			type='button'
		>
			<img
				alt={`${shot.title}, after`}
				className={PICTURE}
				decoding='async'
				height={SHOT_HEIGHT}
				loading='lazy'
				src={urls.after}
				width={SHOT_WIDTH}
			/>
			{beforeWanted ? (
				<img
					alt={`${shot.title}, before`}
					className={cn(PICTURE, showBefore ? 'opacity-100' : 'opacity-0')}
					decoding='async'
					height={SHOT_HEIGHT}
					src={urls.before}
					width={SHOT_WIDTH}
				/>
			) : null}
		</button>
	);
}

function SwitchButton({
	label,
	pressed,
	onPick,
	onPoint,
}: {
	label: string;
	pressed: boolean;
	onPick: () => void;
	onPoint: () => void;
}) {
	return (
		<button
			aria-pressed={pressed}
			className={cn(
				'px-3 py-1 transition-colors duration-150',
				pressed
					? 'bg-cinnabar text-gold'
					: 'bg-surface-high text-text-faint hover:text-gold',
			)}
			onClick={onPick}
			onFocus={onPoint}
			onPointerEnter={onPoint}
			type='button'
		>
			{label}
		</button>
	);
}

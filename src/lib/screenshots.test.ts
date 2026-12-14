import {describe, expect, it} from 'vitest';
import {parseScreenshots, screenshotUrls} from '@/lib/screenshots';

/** A two-entry stand-in for src/content/screenshots.json. */
const STAND_IN = [
	{slug: 'main-menu', title: 'Main menu', caption: 'The five modes.'},
	{slug: 'battle-board', title: 'Battle board', caption: 'Both halves.'},
];

describe('parseScreenshots', () => {
	it('keeps well-formed entries in order', () => {
		expect(parseScreenshots(STAND_IN)).toEqual(STAND_IN);
	});

	it('drops malformed entries and repeated slugs', () => {
		expect(
			parseScreenshots([
				...STAND_IN,
				{slug: 'main-menu', title: 'Again', caption: 'Repeated.'},
				{slug: '../escape', title: 'Bad slug', caption: 'Path.'},
				{slug: 'no-caption', title: 'No caption'},
				null,
				'main-menu',
			]),
		).toEqual(STAND_IN);
	});

	it('reads anything but an array as no screenshots', () => {
		expect(parseScreenshots(undefined)).toEqual([]);
		expect(parseScreenshots({slug: 'main-menu'})).toEqual([]);
	});
});

describe('screenshotUrls', () => {
	it('points at the two pictures under the site base', () => {
		expect(screenshotUrls('main-menu')).toEqual({
			before: `${import.meta.env.BASE_URL}screenshots/main-menu-before.png`,
			after: `${import.meta.env.BASE_URL}screenshots/main-menu-after.png`,
		});
	});
});

/**
 * The before / after screenshots of the home page's gallery.
 *
 * `src/content/screenshots.json` lists them, an array of `{slug, title, caption}`;
 * each slug has two pictures in `public/screenshots/`: `<slug>-before.png` and
 * `<slug>-after.png`, both 256×384 (the DS's two screens, stacked). The list is
 * read at build time; while the file is absent the gallery has no entries and
 * the home page leaves the section out.
 */

export type Screenshot = {
	readonly slug: string;
	readonly title: string;
	readonly caption: string;
};

/** The size of every screenshot: the top and bottom screens, one above the other. */
export const SHOT_WIDTH = 256;
export const SHOT_HEIGHT = 384;

const SLUG = /^[a-z0-9][a-z0-9-]*$/u;

function isScreenshot(value: unknown): value is Screenshot {
	if (typeof value !== 'object' || value === null) return false;
	const entry = value as {slug?: unknown; title?: unknown; caption?: unknown};
	return (
		typeof entry.slug === 'string' &&
		SLUG.test(entry.slug) &&
		typeof entry.title === 'string' &&
		typeof entry.caption === 'string'
	);
}

/** The well-formed entries of a screenshot list, in its order; anything else is dropped. */
export function parseScreenshots(data: unknown): Screenshot[] {
	if (!Array.isArray(data)) return [];
	const seen = new Set<string>();
	const shots: Screenshot[] = [];
	for (const entry of data) {
		if (!isScreenshot(entry) || seen.has(entry.slug)) continue;
		seen.add(entry.slug);
		shots.push({slug: entry.slug, title: entry.title, caption: entry.caption});
	}
	return shots;
}

/** The URLs of a screenshot's two pictures. */
export function screenshotUrls(slug: string): {before: string; after: string} {
	const base = `${import.meta.env.BASE_URL}screenshots/${slug}`;
	return {before: `${base}-before.png`, after: `${base}-after.png`};
}

const LISTS = import.meta.glob<unknown>('../content/screenshots.json', {
	eager: true,
	import: 'default',
});

export const SCREENSHOTS: readonly Screenshot[] = parseScreenshots(
	Object.values(LISTS)[0],
);

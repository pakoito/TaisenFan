import {fireEvent, render} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {ScreenshotGallery} from '@/components/ScreenshotGallery';

/** A two-entry stand-in for src/content/screenshots.json. */
const STAND_IN = [
	{slug: 'main-menu', title: 'Main menu', caption: 'The five modes.'},
	{slug: 'battle-board', title: 'Battle board', caption: 'Both halves.'},
];

const BASE = `${import.meta.env.BASE_URL}screenshots/`;

function renderGallery(): HTMLElement {
	return render(<ScreenshotGallery shots={STAND_IN} />).container;
}

function figure(host: HTMLElement, index: number): HTMLElement {
	const found = host.querySelectorAll('figure')[index];
	if (!found) throw new Error(`no figure ${index}`);
	return found;
}

function pictures(shot: HTMLElement): HTMLImageElement[] {
	return [...shot.querySelectorAll('img')];
}

function press(shot: HTMLElement, label: string): void {
	const button = [...shot.querySelectorAll('button')].find(
		b => b.textContent === label,
	);
	if (!button) throw new Error(`no ${label} button`);
	fireEvent.click(button);
}

describe('ScreenshotGallery', () => {
	it('shows every entry, "after" first, and loads no "before" yet', () => {
		const host = renderGallery();
		expect(host.querySelectorAll('figure')).toHaveLength(2);
		const [after, ...rest] = pictures(figure(host, 0));
		expect(rest).toHaveLength(0);
		expect(after?.getAttribute('src')).toBe(`${BASE}main-menu-after.png`);
		expect(after?.getAttribute('loading')).toBe('lazy');
		expect(after?.getAttribute('width')).toBe('256');
		expect(after?.getAttribute('height')).toBe('384');
		expect(figure(host, 1).textContent).toContain('Battle board');
	});

	it('switches one pair to "before" and back', () => {
		const host = renderGallery();
		const shot = figure(host, 0);
		press(shot, 'Before');
		const [, before] = pictures(shot);
		expect(before?.getAttribute('src')).toBe(`${BASE}main-menu-before.png`);
		expect(before?.className).toContain('opacity-100');
		expect(pictures(figure(host, 1))).toHaveLength(1);

		press(shot, 'After');
		expect(pictures(shot)[1]?.className).toContain('opacity-0');
	});

	it('shows the first pairs and the rest on request', () => {
		const {container} = render(
			<ScreenshotGallery initial={1} shots={STAND_IN} />,
		);
		expect(container.querySelectorAll('figure')).toHaveLength(1);
		const more = [...container.querySelectorAll('button')].find(
			b => b.textContent === 'Show all 2 screenshots',
		);
		if (!more) throw new Error('no show-all button');
		fireEvent.click(more);
		expect(container.querySelectorAll('figure')).toHaveLength(2);
		expect(more.textContent).toBe('Show fewer screenshots');
	});

	it('has no show-all button when every pair fits', () => {
		const host = renderGallery();
		expect(host.textContent).not.toContain('Show all');
	});

	it('switches when the shot itself is tapped', () => {
		const host = renderGallery();
		const button = figure(host, 1).querySelector('button');
		if (!button) throw new Error('no shot button');
		fireEvent.click(button);
		expect(button.getAttribute('aria-label')).toBe(
			'Battle board: showing before. Switch to after.',
		);
	});
});

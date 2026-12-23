import { describe, expect, it } from 'vitest';
import { shown, menuFor, MENU_GROUPS } from './publish';

const entry = (id: string, status: 'draft' | 'live', paths: string[], order = 0) => ({
  id,
  data: { status, paths, order },
});

describe('shown', () => {
  it('shows live content everywhere', () => {
    expect(shown('live', false)).toBe(true);
    expect(shown('live', true)).toBe(true);
  });

  it('shows drafts only while developing, so switching one on is a one-word change', () => {
    expect(shown('draft', true)).toBe(true);
    expect(shown('draft', false)).toBe(false);
  });
});

describe('menuFor', () => {
  const all = [
    entry('pavilion', 'draft', ['wedding'], 7),
    entry('tideline', 'live', ['celebration', 'wedding'], 1),
    entry('arrival', 'draft', ['celebration'], 3),
    entry('standing', 'live', ['business'], 9),
  ];

  it('keeps only the pieces for that path, in menu order', () => {
    expect(menuFor(all, 'celebration', true).map((e) => e.id)).toEqual(['tideline', 'arrival']);
    expect(menuFor(all, 'wedding', true).map((e) => e.id)).toEqual(['tideline', 'pavilion']);
  });

  it('drops drafts on the live site', () => {
    expect(menuFor(all, 'celebration', false).map((e) => e.id)).toEqual(['tideline']);
    expect(menuFor(all, 'wedding', false).map((e) => e.id)).toEqual(['tideline']);
  });

  it('with no path, lists the whole menu', () => {
    expect(menuFor(all, undefined, true).map((e) => e.id)).toEqual(['tideline', 'arrival', 'pavilion', 'standing']);
  });

  it('names a heading for every group a piece can belong to', () => {
    for (const key of ['celebration', 'wedding', 'art', 'business']) {
      expect(MENU_GROUPS.find((g) => g.key === key)?.label).toBeTruthy();
    }
  });
});

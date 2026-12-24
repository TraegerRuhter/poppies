import { describe, expect, it } from 'vitest';
import { shown, menuFor, MENU_KEYS, linksToUnpublished, type MenuKey } from './publish';

const entry = (id: string, status: 'draft' | 'live', paths: MenuKey[], order = 0) => ({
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

  it('groups the menu by both paths, then art and coast businesses', () => {
    expect(MENU_KEYS).toEqual(['celebration', 'wedding', 'art', 'business']);
  });
});

describe('linksToUnpublished', () => {
  const pages = [
    { href: '/menu', status: 'live' as const },
    { href: '/policies', status: 'draft' as const },
    { href: '/guides/pricing', status: 'draft' as const },
  ];

  it('names a link from a live page to a page that is still a draft', () => {
    const body = 'See [the menu](/menu) and [our policies](/policies).';
    expect(linksToUnpublished(body, pages, false)).toEqual(['/policies']);
  });

  it('allows links to live pages, to pages it does not manage, and anchors', () => {
    const body = '[menu](/menu#tideline) · [about](/about) · [enquire](/enquire?event=wedding)';
    expect(linksToUnpublished(body, pages, false)).toEqual([]);
  });

  it('ignores drafts while developing, where every page is built', () => {
    expect(linksToUnpublished('[x](/guides/pricing/)', pages, true)).toEqual([]);
    expect(linksToUnpublished('[x](/guides/pricing/)', pages, false)).toEqual(['/guides/pricing']);
  });
});

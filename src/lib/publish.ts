// What the live site shows. Menu pieces, guides and information pages are
// written ahead of her decisions as drafts: they render while developing and
// never on the live site. Switching one on is changing `status: draft` to
// `status: live` in its content file.

import { PATH_KEYS, type PathKey } from './paths';

export const STATUSES = ['draft', 'live'] as const;
export type Status = (typeof STATUSES)[number];

export function shown(status: Status, dev: boolean = import.meta.env.DEV): boolean {
  return status === 'live' || dev;
}

// The menu's groups: the two doorway paths, plus the two lines of work that
// sit beside them (sculpture, and standing work for coast businesses). Their
// headings are content (src/content/copy.yaml).
export const MENU_KEYS = [...PATH_KEYS, 'art', 'business'] as const;
export type MenuKey = PathKey | 'art' | 'business';

interface MenuEntry {
  id: string;
  data: { status: Status; paths: readonly MenuKey[]; order: number };
}

/** The pieces for one path (or the whole menu), in menu order, drafts only while developing. */
export function menuFor<E extends MenuEntry>(entries: E[], path?: MenuKey, dev: boolean = import.meta.env.DEV): E[] {
  return entries
    .filter((e) => shown(e.data.status, dev) && (!path || e.data.paths.includes(path)))
    .sort((a, b) => a.data.order - b.data.order);
}

interface Managed {
  href: string;
  status: Status;
}

/**
 * Links in a page's markdown to managed pages (menu, guides, information
 * pages) that the live site won't build. Drafts go live one at a time, so a
 * live page linking to a draft would be a broken link; the routes fail the
 * build on any.
 */
export function linksToUnpublished(body: string, pages: Managed[], dev: boolean = import.meta.env.DEV): string[] {
  const hidden = new Set(pages.filter((p) => !shown(p.status, dev)).map((p) => p.href));
  const found = [...body.matchAll(/\]\((\/[^)\s#?]*)/g)].map((m) => m[1].replace(/\/$/, '') || '/');
  return [...new Set(found.filter((href) => hidden.has(href)))];
}

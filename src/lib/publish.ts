// What the live site shows. Menu pieces, guides and information pages are
// written ahead of her decisions as drafts: they render while developing and
// never on the live site. Switching one on is changing `status: draft` to
// `status: live` in its content file.

import { PATH_KEYS, PATHS } from './paths';

export const STATUSES = ['draft', 'live'] as const;
export type Status = (typeof STATUSES)[number];

export function shown(status: Status, dev: boolean = import.meta.env.DEV): boolean {
  return status === 'live' || dev;
}

// The menu's groups: the two doorway paths, plus the two lines of work that
// sit beside them (sculpture, and standing work for coast businesses).
export const MENU_GROUPS = [
  ...PATH_KEYS.map((key) => ({ key, label: `For ${PATHS[key].label.toLowerCase()}` })),
  { key: 'art', label: 'For art' },
  { key: 'business', label: 'For coast businesses' },
] as const;
export const MENU_KEYS = MENU_GROUPS.map((g) => g.key) as [
  (typeof MENU_GROUPS)[number]['key'],
  ...(typeof MENU_GROUPS)[number]['key'][],
];
export type MenuKey = (typeof MENU_KEYS)[number];

interface MenuEntry {
  id: string;
  data: { status: Status; paths: readonly string[]; order: number };
}

/** The pieces for one path (or the whole menu), in menu order, drafts only while developing. */
export function menuFor<E extends MenuEntry>(entries: E[], path?: string, dev: boolean = import.meta.env.DEV): E[] {
  return entries
    .filter((e) => shown(e.data.status, dev) && (!path || e.data.paths.includes(path)))
    .sort((a, b) => a.data.order - b.data.order);
}

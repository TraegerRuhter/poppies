// Content lookups shared by layouts and routes.

import { getCollection, getEntry } from 'astro:content';
import { linksToUnpublished, type Status } from './publish';

/** The words every page shares (src/content/copy.yaml). The build fails without them. */
export async function getCopy() {
  const entry = await getEntry('copy', 'copy');
  if (!entry) throw new Error('Missing content: src/content/copy.yaml');
  return entry.data;
}

/** What the enquiry form and its thank-you page say (src/content/enquiry.yaml). */
export async function getEnquiryCopy() {
  const entry = await getEntry('enquiry', 'enquiry');
  if (!entry) throw new Error('Missing content: src/content/enquiry.yaml');
  return entry.data;
}

/**
 * Fails the build when a page or piece the live site shows links to one it
 * doesn't (a draft). Drafts go live one at a time, so this catches the broken
 * link before it ships.
 */
export async function assertNoLinksToDrafts(): Promise<void> {
  const [info, guides, services] = await Promise.all([
    getCollection('info'),
    getCollection('guides'),
    getCollection('services'),
  ]);
  const anyGuide: Status = guides.some((g) => g.data.status === 'live') ? 'live' : 'draft';
  const managed = [
    ...info.map((p) => ({ href: `/${p.id}`, status: p.data.status })),
    ...guides.map((g) => ({ href: `/guides/${g.id}`, status: g.data.status })),
    { href: '/guides', status: anyGuide },
  ];
  const problems = [
    ...info.map((p) => ({ where: `src/content/info/${p.id}.md`, status: p.data.status, body: p.body ?? '' })),
    ...guides.map((g) => ({ where: `src/content/guides/${g.id}.md`, status: g.data.status, body: g.body ?? '' })),
    ...services.map((s) => ({ where: `src/content/services/${s.id}.md`, status: s.data.status, body: s.body ?? '' })),
  ]
    .filter((page) => page.status === 'live')
    .flatMap((page) => linksToUnpublished(page.body, managed).map((href) => `${page.where} links to ${href}, which is still a draft`));
  if (problems.length > 0) throw new Error(`Links to drafts:\n${problems.join('\n')}`);
}

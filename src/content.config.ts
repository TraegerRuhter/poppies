import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import { PATH_KEYS } from './lib/paths';
import { FIELDS, type FieldKey } from './lib/enquiry';
import { MENU_KEYS, STATUSES, type MenuKey } from './lib/publish';

// Page copy lives in content, not in components (decisions §4), so a CMS later
// is a change of loader rather than a rewrite.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    // Search-result and share-preview text for the page (website ticket 07).
    description: z.string().optional(),
    // Path pages (decisions §7): an opening line under the title and the label
    // on the enquiry button, which carries the path's event type.
    lede: z.string().optional(),
    cta: z.string().optional(),
    // The homepage doorway (decisions §7): one question, two paths, an escape hatch.
    doorway: z
      .object({
        question: z.string(),
        paths: z.array(
          z.object({
            key: z.enum(PATH_KEYS),
            label: z.string(),
            blurb: z.string(),
          }),
        ),
        escape: z.string(),
      })
      .optional(),
  }),
});

const register = z.enum([...PATH_KEYS, 'both']);

// The photographs the site is designed around; also printed as the shot list.
// Entries keep their position in the file, which is the order they appear in
// galleries and on the shot list (the loader would otherwise sort by id).
const slots = defineCollection({
  loader: file('src/content/slots.yaml', {
    parser: (text) =>
      (parse(text) as Record<string, unknown>[]).map((entry, order) => ({ ...entry, order })),
  }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    role: z.enum(['hero', 'portrait', 'gallery']),
    register,
    aspect: z.enum(['3:2', '4:5', '1:1', '16:9']),
    framing: z.string(),
  }),
});

// One shared pool. Each photo is a YAML file beside its image; the paths filter
// by register rather than keeping galleries of their own.
const photos = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/photos' }),
  schema: ({ image }) =>
    z.object({
      image: image(),
      alt: z.string(),
      register,
      slot: reference('slots').optional(),
      // Licensed-character work (e.g. the caterpillar) never takes a hero slot.
      licensedCharacter: z.boolean().default(false),
    }),
});

// The service menu (.scratch/plan/menu.md). Every piece starts as a draft,
// which renders while developing and never on the live site, until she has
// agreed it; then its status becomes live. One piece can sit on several paths.
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    // The "from" price, as it reads on the page.
    price: z.string(),
    paths: z.array(z.enum(MENU_KEYS)).min(1),
    order: z.number(),
    status: z.enum(STATUSES),
  }),
});

// Information pages (how it works, questions, policies, the menu): each is a
// draft until switched on, and renders at /<id>.
const info = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/info' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string().optional(),
    description: z.string(),
    // The link's words in the footer.
    label: z.string(),
    order: z.number(),
    status: z.enum(STATUSES),
    // The questions page: answered in place, and marked up for search.
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    // The menu page lists every piece that is switched on.
    menu: z.boolean().default(false),
  }),
});

// Guides: the longer explainers customers ask for (research 05), at /guides/<id>.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    status: z.enum(STATUSES),
  }),
});

// The footer's service-area towns. Marked provisional until her travel radius
// is known.
const serviceArea = defineCollection({
  loader: file('src/content/service-area.yaml', {
    parser: (text) => [{ id: 'service-area', ...(parse(text) as object) }],
  }),
  schema: z.object({
    provisional: z.boolean(),
    towns: z.array(z.string()).min(1),
  }),
});

// Words that every page shares (navigation, footer, the path pages' closing),
// kept out of components (decisions §4).
const copy = defineCollection({
  loader: file('src/content/copy.yaml', {
    parser: (text) => [{ id: 'copy', ...(parse(text) as object) }],
  }),
  schema: z.object({
    nav: z.object({ about: z.string(), enquire: z.string() }),
    footer: z.object({ area: z.string(), guides: z.string() }),
    path: z.object({ menuHeading: z.string(), work: z.string(), closingHeading: z.string(), closingText: z.string(), cta: z.string() }),
    guides: z.object({ title: z.string(), description: z.string(), more: z.string() }),
    menuGroups: z.object(Object.fromEntries(MENU_KEYS.map((k) => [k, z.string()])) as Record<MenuKey, z.ZodString>),
    houseRules: z.string(),
    draftNote: z.string(),
  }),
});

// What the enquiry form and its thank-you page say (decisions §4). Which
// fields are required stays in src/lib/enquiry.ts; every required field must
// say here how to ask for it again.
const enquiryField = z.object({
  label: z.string(),
  hint: z.string().optional(),
  blank: z.string().optional(),
  invalid: z.string().optional(),
  past: z.string().optional(),
  choose: z.string().optional(),
  options: z.array(z.string()).optional(),
});
const enquiry = defineCollection({
  loader: file('src/content/enquiry.yaml', {
    parser: (text) => [{ id: 'enquiry', ...(parse(text) as object) }],
  }),
  schema: z.object({
    page: z.object({ title: z.string(), description: z.string(), eyebrow: z.string(), heading: z.string(), intro: z.string() }),
    optional: z.string(),
    errors: z.object({ title: z.string(), heading: z.string(), prefix: z.string() }),
    submit: z.string(),
    sending: z.string(),
    promise: z.string(),
    fields: z
      .object(Object.fromEntries(FIELDS.map((f) => [f.key, enquiryField])) as Record<FieldKey, typeof enquiryField>)
      .refine((fields) => FIELDS.every((f) => !f.required || fields[f.key].blank), {
        message: 'Every required enquiry field needs a `blank` message',
      }),
    thanks: z.object({
      title: z.string(),
      description: z.string(),
      eyebrow: z.string(),
      heading: z.string(),
      lead: z.string(),
      nextHeading: z.string(),
      next: z.array(z.string()).min(1),
      back: z.string(),
    }),
  }),
});

export const collections = { pages, slots, photos, services, info, guides, serviceArea, copy, enquiry };

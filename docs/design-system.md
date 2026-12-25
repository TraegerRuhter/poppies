# Design system

The whole system is two files: `src/styles/tokens.css` (values) and
`src/styles/global.css` (base elements and the few shared classes). Components
keep their own `<style>` blocks but should only use tokens. The look comes from
decisions §8 in `.scratch/website/decisions.md`: warm neutral ground, the
photographs supply the colour, the poppy accent is used sparingly.

Light only. There is no dark mode; `color-scheme: light` is declared so form
controls and date pickers stay light. Don't add one without a decision.

## Colour

| Token | Purpose |
| --- | --- |
| `--ground` | Page background. Shifts with temperature. |
| `--surface` | Cards, frames, form fields — a step lighter than ground. Shifts. |
| `--ink` | Headings, body text, the button fill, the focus ring. |
| `--ink-muted` | Secondary text: prose paragraphs, ledes, captions, hints, nav. |
| `--ink-hover` | Button hover/pressed fill. |
| `--line` | Hairline dividers and card borders (decorative, not required to be seen). |
| `--line-strong` | Borders that must be seen: form inputs and selects (≥3:1). |
| `--support` | List markers, the door arrow, dashed draft borders. Shifts. |
| `--accent` | The poppy: the wordmark dot and the form's error rule. Never a field, never body text. |
| `--selection` | Text selection highlight. |

**Temperature.** `data-temperature="warm"` (celebrations) or `"cool"`
(weddings) on `<html>` or any element re-tints ground, surface, line and
support. Ink and accent never change.

### Contrast (WCAG 2.x, measured)

| Foreground on background | default | warm | cool | Use |
| --- | --- | --- | --- | --- |
| ink on ground / surface | 13.5 / 14.8 | 13.3 / 14.5 | 13.4 / 14.5 | any text — AAA |
| ink-muted on ground / surface | 5.0 / 5.5 | 4.9 / 5.4 | 5.0 / 5.4 | any text — AA |
| ground on ink (button) | 13.5 | 13.3 | 13.4 | AAA |
| ground on ink-hover | 10.5 | — | — | AAA |
| support on ground / surface | 3.6 / 4.0 | 3.5 / 3.8 | 5.7 / 6.1 | graphics and large text only (≥3:1) |
| accent on ground / surface | 4.1 / 4.5 | 4.0 / 4.4 | 4.0 / 4.4 | graphics or large text only |
| line-strong on ground / surface | 3.3 / 3.6 | 3.2 / 3.5 | 3.3 / 3.5 | control borders (1.4.11 ≥3:1) |
| line on ground / surface | 1.2 / 1.4 | 1.2 / 1.3 | 1.2 / 1.3 | decoration only |
| ink on selection | 9.9 | | | |

Placeholders use `--ink-muted` (5.4:1); the browser default grey was 2.3:1.

## Type

Fraunces Variable (display: h1–h3, wordmark, prices, door labels) at weight
400; Inter Variable for everything else. No script faces.

| Token | Size | Use |
| --- | --- | --- |
| `--step--2` | 0.78rem | Eyebrows (uppercase, 0.14em tracking), captions, form hints, dev flags |
| `--step--1` | 0.875rem | Nav, footer, form labels, tables, service body |
| `--step-0` | 1rem | Body (line-height 1.6) |
| `--step-1` | 1.25rem | h3, ledes, prices |
| `--step-2` | 1.5 → 2.2rem fluid | h2, door labels |
| `--step-3` | 2 → 3.4rem fluid | h1 |

The wordmark (1.5rem in `Base.astro`) is the one deliberate off-scale size.
Headings get `text-wrap: balance`, paragraphs and list items `pretty`.

## Space and layout

| Token | Value | Use |
| --- | --- | --- |
| `--space-0` | 0.25rem | Label-to-field, tight stacks |
| `--space-1` | 0.5rem | List item gaps, small padding |
| `--space-2` | 1rem | Default gap; button top margin |
| `--space-3` | 1.5rem | Card padding, form row gap, heading-to-content |
| `--space-4` | 2.5rem | Between blocks within a section |
| `--space-5` | 4rem | Section padding (`padding-block`) |
| `--gutter` | 16px | Side padding of `.wrap` |
| `--measure` | 1080px | Max page width (`.wrap`) |
| `--measure-text` | 40rem | Max width of running prose (~70ch) |
| `--measure-narrow` | 34rem | Ledes and short side-by-side text |
| `--gallery-gap` | 0.75rem | Between gallery photos |
| `--radius` | 2px | Buttons and fields. Cards and frames are square. |

**Breakpoints** (custom properties can't go in media queries, so these are
the agreed set — reuse them, don't invent new ones): `720px` page layouts go
to one column; `640px` gallery rows re-flow; `520px` form field pairs stack.

No shadows and no z-index anywhere; keep it that way unless something truly
overlaps.

## Motion and focus

- `--ease`, `--duration` (250ms) for hover transitions; `--rise-duration`
  (600ms) for the `.rise` entrance (12px fade-up). Stagger siblings with
  `animation-delay` in 80ms steps.
- `prefers-reduced-motion: reduce` collapses every animation and transition
  site-wide (global.css) — no per-component work needed.
- Focus: `:focus-visible` everywhere gets `--focus-ring` (3px solid ink) at
  `--focus-offset`. Never set `outline: none`. A component may restate the
  ring with the tokens or change only the offset.

## Components

| Component | Notes |
| --- | --- |
| `.wrap` | Centred, `--measure` wide, gutters. Every section uses it. |
| `.divided` | Hairline between sections, inside the gutters. Use with `.wrap`. |
| `.eyebrow` | Small uppercase kicker above an h1/h2. |
| `.button` | The only call to action. Ink fill, hover `--ink-hover`, presses 1px. One per view region. |
| `.rise` | Entrance motion for above-the-fold content only. |
| `Base.astro` | Header (wordmark + wrapping nav), footer. Sets `data-temperature`. |
| `Frame.astro` | A photo slot; an unfilled slot is a quiet surface panel with caption — never a broken image. |
| `Gallery.astro` | Rows that always fill their width; photos crop to cells. |
| `PathPage.astro` | A doorway path: hero, prose, menu, gallery, closing CTA. |
| `Reading.astro` | Guides and info pages: eyebrow, h1, prose, button. The print styles are written for these pages. |
| `Services.astro` | Menu cards: surface, line border, price in display face. Drafts dashed. |
| `prototype/*` | Throwaway homepage sketches; not held to this system. |

## Print

global.css prints the reading pages on plain white: nav, buttons and dev flags
hidden, muted text darkened, headings kept with their content, external link
URLs shown. The shot list has its own extra print rules.

## Do / don't

- Do reach for a token first; add one only when a value repeats or has a
  meaning. Document it here.
- Do keep text on `--ink` or `--ink-muted` only. Don't set text in
  `--support`, `--accent` or `--line` below 24px (18.7px bold).
- Do use `--line-strong` for anything a user must find (inputs); `--line` is
  decoration.
- Don't use the accent as a background or for more than a dot or a rule.
- Don't add shadows, gradients, rounded cards or bouncy motion.
- Don't hardcode the business name — it comes from `src/site.config.ts`.
- Don't write copy in components — it lives in `src/content`.

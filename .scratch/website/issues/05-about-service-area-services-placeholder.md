# 05 — About, service area, and a services placeholder

**What to build:** The supporting pieces every path needs.

- **About** with a slot for a photograph of her. For a business entering someone's home or wedding venue, "who is this person" is a live question (decisions §7).
- **A footer naming the service-area towns explicitly**, for local search and to head off quotes from three hours inland. The real list depends on her travel radius (offering-model ticket 03, question 5), so it is a content value with a provisional list, not hardcoded.
- **A services content collection holding one placeholder entry**, clearly marked as blocked on the offering-model map (`.scratch/offering-model/map.md`). The shape of a service entry is not decided here; this only proves services render from content.

**Blocked by:** 01 — Skeleton site live on Vercel.

**Status:** ready-for-agent

- [x] About section renders with a photo slot that participates in the shot list (ticket 03's slot convention, or a compatible one if 03 has not landed)
- [x] Footer lists service-area towns from content; the list is marked provisional
- [x] A services collection exists with one placeholder entry that states it is blocked on the offering model
- [x] Nothing on the site states a service, package or price that the offering model has not produced

## Comments

**2026-10-31 — built.**

- **About** is at `/about` and in the header nav. It's the `about-portrait`
  shot-list slot beside the copy in `src/content/pages/about.md`. **The copy is
  my draft and assumes she works alone** ("done by the person you speak to").
  That's offering-model checklist question 7, still unanswered, so change it if
  she has or wants help. It needs her story; nothing about her is invented.
- **Service area** is in `src/content/service-area.yaml` and renders in every
  page's footer: "Balloon installations on the Oregon coast — Lincoln City,
  Depoe Bay, Newport, Waldport and Yachats." **The towns are a provisional
  central-coast guess**, marked `provisional: true`, until her travel radius is
  known (checklist question 5).
- **Services** are a content collection holding one placeholder that names the
  offering-model map as its blocker. Placeholders render **in development
  only**. Checked: the placeholder shows on `/celebrations` under `pnpm dev`,
  and appears nowhere in the production build. So the live site states no
  service, package or price. When the offering model lands, entries with
  `status: live` will appear on the path pages.

Also checked: `/about` has no overflow at 1280px or 390px.

**2026-10-31 — review fixes.**

- **The `provisional` flag is now read.** While developing, the footer shows a
  dashed "provisional" tag pointing at `service-area.yaml`. Like placeholder
  services, it never appears on the live site.
- **The About copy no longer claims she works alone.** The second paragraph
  now says the work "starts with a conversation" about colours and space.
- **No invented prices.** The enquiry form's budget bands were removed (see
  ticket 02).

**2026-12-23 — the menu, built as drafts.**

- **The nine pieces from `.scratch/plan/menu.md`** are in `src/content/services/`,
  with a tagline, a "from" price, the paths they belong to and an order. Each
  is `status: draft`: shown while developing, never on the live site
  (`src/lib/publish.ts`, tested). A path page shows its pieces under "Pieces
  and prices"; with none live, the section is left out.
- **New pages, also drafts:** `/menu`, `/how-it-works`, `/questions` (with
  FAQ structured data), `/policies` (from `.scratch/plan/policies.md`, which
  waits on the lawyer) in `src/content/info/`, and four guides at `/guides/`
  from the explainers. The nav and footer link to each once it's live.
- **To switch one on:** change its `status: draft` to `status: live`.
  Checked: a build with every draft live builds all 11 pages, and a build
  with none live builds none of them.
- **Shared words** (nav, footer, the path pages' closing, the button) moved
  from components into `src/content/copy.yaml` (decisions §4).

**2026-12-24 — review fixes.**

- **A live page can't link to a draft.** Drafts go live one at a time, and
  `/menu` links to `/policies`, which waits on the lawyer. Every build now
  checks the whole set and fails, naming the file and the link, if a live
  page or piece links to a draft (`src/lib/content.ts`, tested in
  `publish.test.ts`). Checked: switching on `/menu` alone fails the build
  with "src/content/info/menu.md links to /policies, which is still a
  draft".
- **Each guide has its own title** in the browser tab and search results.
  Before, every guide was titled "Guides".
- **The house rules show wherever the menu does**: on `/menu` and under each
  path page's pieces.
- **Shared words come from one helper** (`getCopy()`), which fails the build
  if `copy.yaml` is missing. Menu group headings, the house rules and the
  draft note moved there too. The nav takes the path pages' names from
  `src/lib/paths.ts`, and the menu link from the menu page's label.
- **The placeholder criterion above is superseded**: the nine draft pieces
  replaced the single placeholder entry, and do the same job.

# Critique report: persona walkthroughs (item 15) and design critique (item 7)

Report only. Nothing in `/home/user/poppies` was edited. Screenshots are all under
`/tmp/claude-0/s/134042662839/scratchpad/critique/`:

- `personas/{live|dev}-{persona}-NN.png`: one viewport shot per step (iPhone 13; the venue persona at 1440×900)
- `personas-live.json`, `personas-dev.json`: the step log (what was tried, the URL, and found or NOT FOUND)
- `routes/{route}-{375|768|1440}.png`: full-page shot of every route in the dev view, drafts included (57 shots)
- `live/*-iphone13.png`: full pages of the live build
- Scripts: `persona.cjs`, `routes.cjs`, `ovf.cjs`, `a11y.cjs`

**How I ran it**
- **Dev view:** `pnpm dev --port 4406`.
- **Live view:** `pnpm preview` does not work with the Vercel adapter. It fails with "Preview server process exited before becoming ready". So I served the prerendered `dist/client` output (copied to `live-dist/`) on port 4416.
- **The enquiry form in the live view:** `/enquire` renders on demand, so it is not in the static output. Live-view steps that reach the form were sent to the dev server. The form has no draft-dependent content.
- **Dev toolbar:** the Astro dev toolbar shows in the `routes/` shots. Ignore it. It is hidden in the persona shots.

---

## Part A: persona walkthroughs

**What the live site shows today.** The homepage, Celebrations, Weddings, About, the enquiry form and the thanks and error pages. Every photo slot is an empty placeholder that prints the photographer's shot-list notes. There are **no prices, no menu, no FAQ, no policies, no guides and no contact details**. The whole live site is "two doors and a form".

**What the dev view adds.** The menu with prices (and in the nav), "Pieces and prices" on both path pages, How it works, Questions, Policies and Guides (in the footer).

### 1. Bride, 8 months out, comparing decor vendors (iPhone 13)

**Goal:** Does this studio fit my style and budget? Do they come to my venue? What if it's windy? Can I trust them?

**Path:** Home → Weddings door → scroll → prices → Questions → Enquire (`?event=wedding`, and "A wedding" is pre-selected, which is good).

| Step | Live | Dev |
|---|---|---|
| Understands the business from the first screen | ✗ The H1 is "What are you planning?". The words "balloon" and "Oregon coast" appear nowhere on the first screen (`live-bride-01.png`) | same |
| Sees wedding photos | ✗ Six grey placeholders that read like photographer notes: "The calmest, most muted piece you have… It sets the wedding tone even without a wedding." (`live-bride-03.png`) | same |
| Starting price | ✗ Not found | ✓ "Pieces and prices", about 2.5 screens down: Tideline from $500, Headland $550, Pavilion from $3,000 (`dev-bride-05.png`, `dev-bride-06.png`) |
| Travel fee / "do you come to us?" | ✗ | ✗ Not on the Weddings page. It exists only in Policies → "Where we travel", and that table still says `$[flat fee]` |
| Wind or rain plan | ✗ | Partly. "Weighted for coast wind" is on the Headland card. The full fallback-under-cover plan is only in Questions and Policies |
| Reviews or social proof | ✗ | ✗ None anywhere |
| Enquire | ✓ The form works and the wedding type is pre-selected (`*-bride-11.png`). But the heading "Tell us about your day." and the copy are generic |

**Hesitations:**
- She never learns who the person behind the studio is. The About page has no name and no face.
- The Weddings page says "tell us early", but never says how early.
- The Weddings page does not list the Headland arch under "For weddings" on /menu. It is grouped under celebrations only, which is inconsistent with the Weddings page, where it does appear.

**Succeeded?**
- Live: no. She would bounce: no photos, no price.
- Dev: partly. She gets a price, but no proof, and nothing on travel from the valley.

**Top fix:** A wedding "starting from" line and a "Coming from the valley? Travel and weather" block on the Weddings first screen. Show real photos, or hide the shot-list text (see B-1).

### 2. Parent, child's birthday in 2 weeks, wants a price (iPhone 13)

**Path:** Home → Celebrations → scroll for price → Enquire.

**Friction:**
- **Live:** no price anywhere (`live-parent-03.png`, `live-parent-04.png`). Their only option is a 13-field form with the date required. They get a reply "usually within a couple of days" (thanks page) for an event 14 days out. **Likely to leave.**
- **Dev:** the prices are there (`dev-parent-04.png`). But the first card is "$28 a foot… From $500, installed", which feels expensive for a kid's party.
  - The affordable option, **Collected, $136**, is 5th of 6 cards (`dev-parent-06.png`). It is the right answer for this person, and it's buried.
- **Lead time:** "Seven days' notice" appears only inside The Arrival card. The general "a week is our standard notice" is only on /questions. Two weeks is fine, but they have to dig to learn that.
- **Child safety:** there's nothing on the Celebrations page (dev) about choking hazards or latex. A /guides/safety page exists, but it's linked only from the footer.
- **The form:** the label "Tell us about your day." works. Date and Town are required (`dev-parent-10.png`, browser validation). There's no per-piece "Ask about this" button on the price cards, so the chosen piece isn't carried into the form.

**Succeeded?** Live: no. Dev: yes, after scrolling about 3 screens.

**Top fix:** Put a "From $136 (pick-up) · from $500 installed" price strip near the top of Celebrations. Order the cards cheapest first, or call out Collected for small parties.

### 3. Vacation-rental property manager wanting a repeatable welcome setup (iPhone 13)

**Path:** Home → looks for "rental / property manager" → menu → The Arrival → Policies → Enquire.

**Friction:**
- **Live:** the words rental, vacation and property manager appear nowhere on any live page (`live-propmgr-02.png`). /policies returns 404. **Fails.**
- **Dev:**
  - The Arrival is written for the guest ("You send the door code, or the property manager lets us in", `dev-propmgr-04.png`). There's no offer for the manager: no partner or referral programme, no bulk or recurring terms, no "add this to your pre-arrival email". The plan's #1 channel (`the-plan.md`, Celebrations engine) has no landing page.
  - "Rental houses" in Policies (`dev-propmgr-06.png`) covers access and the door code. That's useful, but it's for guests.
  - The enquiry "What are you planning?" offers only Birthday, Wedding or Something else (`dev-propmgr-07.png`). There's no "I'm a business / property manager". The required **Date** field makes no sense for an ongoing partnership.
  - The "How did you hear" list has no property-manager option.

**Succeeded?** No in either view. They would have to pick "Something else" and invent a date.

**Top fix:** A draft "For property managers" page (or menu group) and a "For a business" event type that doesn't require a date.

### 4. Downtown shop owner considering a window display (iPhone 13)

**Path:** Home → About → /menu → Standing Order → Enquire.

**Friction:**
- **Live:** no business offer anywhere. /menu returns 404 (`live-shop-04.png`). **Fails.**
- **Dev:**
  - The home and path pages say nothing to businesses (`dev-shop-02.png`).
  - The Standing Order ($240 a month, 3-month minimum) is the **last card on /menu**, about 4,400px down on a phone (`dev-shop-05.png`).
  - Neither path page shows it, because `paths: business` isn't a doorway.
  - There's no storefront photo slot (also flagged by the research).
  - "Insurance" is found on /menu only inside the Pavilion card. Nothing says Poppies can supply a COI or a proper invoice for a business.
  - The enquiry form has the same problem as #3: "Tell us about your day." and a required date.

**Succeeded?** Live: no. Dev: only if they guess to open "The menu" and scroll to the end.

**Top fix:** A third, smaller door or link on the homepage, "For coast businesses →". Plus a business event type on the form and a one-line "Insured; certificate and itemised invoice on request" (once that's true).

### 5. Proposal next week (iPhone 13)

**Path:** Home → guesses Celebrations → The Question → Enquire.

**Friction:**
- The home door blurb says "Birthdays, showers, parties". Nothing signals proposals (`*-proposal-02.png`).
- **Live:** "proposal" appears on no page. **Fails.**
- **Dev:**
  - The Question is the 4th card on Celebrations (`dev-proposal-05.png`). It's from $750, and from $1,200 with a photographer.
  - It does not state its own lead time. The user has to cross-reference the "week's notice + 15% rush" rule on /questions.
  - "At a viewpoint that allows it" doesn't say who gets the State Parks permit. Policies says the customer does. That's a nasty surprise a week out.
  - The form's event type is pre-set to "A birthday or celebration". There's no "A proposal" option. It's a secret event, and there's no note about discreet contact (email only, which is fine).
  - The thanks page promises "usually within a couple of days". For an event next week, that's a third of the lead time.

**Succeeded?** Live: no. Dev: partly.

**Top fix:**
- Add "proposals" to the Celebrations door blurb and page lede.
- Put lead time and permit responsibility on The Question card.
- Add a proposal event type.
- Promise a same-day reply.

### 6. Venue coordinator checking safety, insurance and setup rules (desktop 1440)

**Path:** Home → About → footer → Policies → guides/safety → Weddings (Pavilion).

**Friction:**
- **Live:** the footer is "© 2026 Poppies · About · Enquire" (`live-venue-04.png`). /policies and /guides/safety return 404. **Fails.**
- **Dev:**
  - Policies loads (`dev-venue-05.png`), but it's about 4,700px long with **no table of contents or jump links**.
  - **Liability insurance is never mentioned in Policies** (`dev-venue-06.png`). The only mention is "bring the insurance certificate" inside the Pavilion card on /weddings and /menu (`dev-venue-10.png`).
  - The useful rules exist, but they're scattered:
    - "Freestanding… don't attach anything without permission" and "No foil near power lines" (`dev-venue-07.png`)
    - Teardown and the fragment sweep
    - Latex
  - Missing: setup and load-in window, access needs, vehicle, how much floor space an arch needs, weights (no stakes in lawns?), a fire or exit clearance statement, and a "for venues" contact.
  - Policies still shows template brackets: `[7]`, `[20] mph`, `[8 a.m.]`, `$[flat fee]`, and "[Her call: see decisions-for-her.md, call 8.]". That's fine as a draft, but it blocks going live.

**Succeeded?** No. The insurance question goes unanswered in both views.

**Top fix:** A draft "For venues and planners" section in Policies, linked from the footer: insurance (COI on request), load-in and teardown windows, freestanding and weighting, latex, clean-up, contact.

### Cross-persona summary

| Persona | Live | Dev | Biggest blocker |
|---|---|---|---|
| Bride | ✗ | ~ | No photos or proof; no travel fee on the Weddings page |
| Parent | ✗ | ✓ (after 3 screens) | Price not on the first screen; cheap option buried |
| Property manager | ✗ | ✗ | No B2B or partner page; form assumes one event date |
| Shop owner | ✗ | ~ | Business offer only at the bottom of /menu; no entry from home |
| Proposal | ✗ | ~ | "Proposal" invisible from home; no lead time or permit on the card |
| Venue coordinator | ✗ | ✗ | No insurance statement; Policies has no TOC |

The live site fails every persona, because everything that answers their questions is a draft. The most valuable single act is the owner's decisions that let the menu, Questions and Policies go live. Second is real photos.

---

## Part B: design critique (dev view, 375 / 768 / 1440)

### Checks run on every route

1. **HTTP status.** Every route returns 200 at all three widths, except the deliberate 404 test.
2. **Horizontal overflow at 375.** Every page overflows in dev, with `scrollWidth` 388 against a 375 viewport (`ovf.cjs`). The cause is `nav` in `Base.astro`: once "The menu" link is present there are five links in a `display:flex` row with no wrap. The live build does not overflow yet, because the menu is a draft. **It will start overflowing the day the menu goes live.**
3. **Tap targets.** All nav and footer links are 17px tall (`routes.json`: "About 39x17", "Enquire 50x17" and so on). Inline links are 20px. Both are under the WCAG 2.5.8 minimum of 24px and Apple's 44pt guidance.
4. **Contrast.** Muted text #6f675e on ground is 4.98:1, which passes. **The input border #e2dbd1 on surface is 1.35:1**, which fails WCAG 1.4.11 non-text contrast of 3:1. Form fields are nearly invisible as boxes (`routes/enquire-375.png`). The accent #d2452f is 4.06:1. That's OK for the dot, but not for small text.
5. **Headings.** Each page has one H1 and a sensible H2/H3 order.
6. **Missing structure.** There is no skip link and no `aria-current` on nav items.
7. **Position of the first button (`a.button`) at 375.**

| Page | Position | Note |
|---|---|---|
| Home | 2414px | about 3 screens down; the door cards are the only links above it |
| Celebrations | 466px | |
| About | 1041px | |
| Menu | 4433px | |
| Questions | 2307px | |
| Policies | 6121px | |

### Findings ranked by impact

#### HIGH

**B-1. Placeholder panels print internal shot-list directions to customers, on the live site.**
- **Where:** every page with a `Frame`, through `src/components/Frame.astro`, which renders `slot.data.title` and `slot.data.framing`.
- **What's wrong:** customers read lines such as "Your single strongest installation… Not character work.", "Character pieces are fine here, never in a hero." and "You, at work, mid-build, hands in frame." (`live/home-iphone13.png`, `routes/about-1440.png`). It reads as unfinished and talks to the owner, not the customer.
- **Fix:** in production (`!import.meta.env.DEV`), render the placeholder as a quiet panel with no caption or framing. Or collapse galleries with no photos and hide the "Recent work" heading. Keep the notes in dev and on /shot-list.
- **Area:** gallery workstream.

**B-2. The homepage first screen never says what the business is.**
- **Where:** `src/pages/index.astro`, `src/content/pages/home.md`.
- **What's wrong:** "What are you planning?" plus two doors. "Balloon installations for the Oregon coast" is the H2, about 1.3 screens down on a phone. There's no price, no place and no primary CTA above the fold (`personas/live-bride-01.png`).
- **Fix:** one line above or under the H1: "Balloon garlands, arches and installations — Lincoln City to Yachats." Add "From $136 / installed from $500" once prices are live. Add a visible Enquire button.
- **Area:** homepage-first-screen prototype workstream.

**B-3. No prices on the live site.**
- **Where:** live /celebrations and /weddings. The services are all `status: draft`.
- **What's wrong:** price is the first filter for couples and guests (research §2.3, §3.3).
- **Fix:** this is the owner's decision. Once made, flip the services and the menu to live. Until then, even a single "Installed pieces start at $500" line in `copy.yaml` would help, if she approves the number.

**B-4. Header nav overflows and wraps badly once the menu is live; tap targets are tiny.**
- **Where:** `src/layouts/Base.astro` (`nav { display:flex; gap: var(--space-3) }`).
- **What's wrong:**
  - At 375 the nav overflows by 13px.
  - "The menu" breaks onto two lines (`personas/dev-propmgr-03.png`).
  - Links are 17px tall.
  - The nav takes about 120px of a phone's first screen without being a real menu.
  - Enquire is styled the same as the other links.
- **Fix:**
  - `flex-wrap: wrap` and `white-space: nowrap` on links.
  - `padding-block: 12px` on links, for at least 44px tap height.
  - On narrow screens, either a compact menu button or a horizontally scrollable row.
  - Style "Enquire" as a small primary button.
- **Area:** overlaps the sticky Enquire button and design-system workstreams.

**B-5. The enquiry form doesn't fit four of the six personas.**
- **Where:** `src/pages/enquire/index.astro`, `src/lib/enquiry.ts` (`EVENT_TYPES`).
- **What's wrong:**
  - The event types are birthday, wedding or something else. There's no proposal, rental-house surprise, business or venue partner.
  - Date and Town are required even for ongoing business.
  - The heading "Tell us about your day." assumes a single event.
  - 13 fields stack about 1,260px tall on a phone.
  - There's no phone field and no promised reply time on the form itself.
- **Fix:**
  - Add event types "A proposal", "A rental-house surprise (The Arrival)" and "For my business".
  - Make Date optional when the type is business.
  - Carry `?piece=` from each price card.
  - Show "We reply within a day" next to the button.
  - Group the optional fields under a "More details (optional)" heading.
- **Area:** enquiry-form workstream.

**B-6. Form-field borders are 1.35:1 contrast.**
- **Where:** `src/pages/enquire/index.astro` (`border: 1px solid var(--line)`).
- **What's wrong:** the fields barely read as fields, especially in sunlight on a phone (`routes/enquire-375.png`).
- **Fix:** use `--support` (#8a7d6c, 3.6:1) for input borders, or a new `--line-strong` token.
- **Area:** design-system and enquiry-form workstreams.

**B-7. No trust signals anywhere.**
- **What's missing:**
  - Reviews
  - The owner's name or face (About has only a placeholder)
  - An email or phone (`site.email` is null)
  - "Insured", a business address or town, social links
- **Error page:** with no email, `/enquire/error` leaves a failed sender with no alternative at all (`routes/enquire_error-375.png`).
- **Fix:**
  - Put her first name and one sentence of her story on About; she decides.
  - Set `site.email` as soon as the domain mailbox exists.
  - Show a reviews block once real reviews exist.
  - Have the error page offer some way to reach her.
- **Area:** reviews workstream (reviews); the owner (facts).

**B-8. B2B and venue audiences have no entry point.**
- **Where:** home doors, nav, footer.
- **What's wrong:** the Standing Order, property-manager partnerships and venue information sit only at the bottom of /menu, or nowhere.
- **Fix:** a third, text-only door ("For coast businesses and venues →") on the homepage. It goes to a draft page that groups the Standing Order, ribbon cuttings, The Arrival for property managers, and the venue and insurance facts.

#### MEDIUM

**B-9. Reply-time promises contradict each other.**
- **The three versions:**
  - The thanks page says "usually within a couple of days" (`src/pages/enquire/thanks.astro`).
  - How it works says "within a day" (`src/content/info/how-it-works.md`).
  - The research recommends under 3 hours.
- **Fix:** one promise, kept in `copy.yaml` and used everywhere. "Within a day; usually the same day" is a good default if she agrees.

**B-10. The error page has a copy bug: "assume we have it.Please try".**
- **Where:** `src/pages/enquire/error.astro`.
- **What's wrong:** the JSX expression drops the space between the two sentences.
- **Fix:** add `{' '}` before the conditional, or put the space inside both branches.
- **Note:** these words are also hardcoded in a component, against decisions §4.

**B-11. No custom 404.**
- **Where:** `src/pages/` has no `404.astro`. Dev shows Astro's black 404 (`routes/nope-404-375.png`), and Vercel will show its own default.
- **What's wrong:** a draft-linked or mistyped URL dumps users off the brand.
- **Fix:** add a `404.astro` with the nav, "That page isn't here", the two doors and an Enquire link.

**B-12. The price cards have no action and no image.**
- **Where:** `src/components/Services.astro`.
- **What's wrong:** each card ends at the price, so the reader has to scroll to the page-bottom CTA. With six cards on Celebrations, that's about 2,000px.
- **Fix:**
  - Add an "Ask about The Tideline →" link per card (`/enquire?event=…&piece=tideline`).
  - Add a small photo slot per piece once photos exist.
  - Consider ordering Celebrations by price, or tagging Collected "No minimum".

**B-13. The menu's group placement doesn't match the path pages.**
- **Where:** `src/content/services/*.md` (`paths`), `src/lib/publish.ts`.
- **What's wrong:**
  - The Headland and The Tideline show on /weddings, but /menu lists them only under "For celebrations".
  - "For weddings" on /menu shows only The Cloud and The Pavilion. That suggests a wedding arch isn't offered.
- **Fix:** list multi-path pieces in every group they belong to, or use "For any event" plus specific groups.

**B-14. Policies is very long, with no navigation; Questions has no jump list.**
- **Where:** `src/content/info/policies.md`, `src/components/Reading.astro`.
- **What's wrong:** Policies is 6,462px at 375, with 11 sections.
- **Fix:** an auto-generated "On this page" list from the H2s in `Reading.astro`. Consider `<details>` for the Questions page on mobile.

**B-15. Draft content still holds template brackets and owner notes.**
- **Where:** `policies.md`.
- **What's wrong:** `[7]`, `[3]`, `[10]`, `[20] mph`, `[8 a.m.]`, `$[flat fee]`, `[within 24 hours]`, `[email or text]` and "[Her call: see decisions-for-her.md, call 8.]".
- **Fix:** a build check that fails if a `status: live` file contains `[`…`]` placeholders (similar to `linksToUnpublished` in `src/lib/publish.ts`). Then track the owner's answers.

**B-16. Key facts live only on the long info pages.**
- **What's wrong:**
  - The travel fee is not on /weddings.
  - Lead time is not on The Question.
  - Child safety is not on /celebrations.
  - The wind plan is not on /weddings.
- **Fix:**
  - A short "Good to know" strip on each path page: notice, travel, wind, latex, with links.
  - A "Coming from the valley?" block on /weddings.

**B-17. The doors don't name everything people come for.**
- **Where:** `src/content/pages/home.md` (doorway blurbs).
- **Fix:** Celebrations becomes "Birthdays, proposals, rental-house surprises and parties." Weddings becomes "Arches, garlands and a tent that's a venue."

**B-18. The home "See the work" link goes to empty placeholders.**
- **Where:** `index.astro`, the `#work` anchor.
- **Fix:** until photos exist, hide the link, or point it at the menu (or at nothing).
- **Area:** gallery workstream.

**B-19. No `aria-current` on the active nav item, and no skip link.**
- **Where:** `Base.astro`.
- **Fix:**
  - Add `aria-current="page"` and an underline style.
  - Add a "Skip to content" link (`<main id="main">`).

#### LOW

**B-20. Draft-only visual noise.**
- **What's wrong:** the provisional badge in the footer (`provisional — see src/content/service-area.yaml`) and the dashed card borders. They are dev-only, so they're not a live issue. Still, the badge wraps awkwardly at 375 (`routes/home-375.png`).

**B-21. Type scale.**
- **What's wrong:**
  - `--step-1` (1.25rem) and `--step-2` (clamp from 1.5 to 2.2rem) are close at mobile widths. Card titles (H3 at step-2) nearly match section H2s ("Pieces and prices" against "The Tideline", `personas/dev-bride-05.png`).
  - The price line uses the display font at about the same size as the card title. It's good that it's prominent, but the hierarchy title → tagline → price is flat.
- **Fix:**
  - Make H3 in cards `--step-1`.
  - Keep the price at step-2, or give it the accent colour sparingly.
  - Bump the gap between `--step-1` and `--step-2`.

**B-22. Spacing rhythm.**
- **What's wrong:**
  - The home first screen has a large empty band (`--space-5`, 4rem, plus a divider) between the doors and the intro section. On a phone it reads as the end of the page (`personas/live-bride-01.png`, bottom third).
  - Path pages repeat "divided" rules between every section. With all-placeholder content, the page feels like a stack of empty boxes.
- **Fix:** reduce the gap after the doors to `--space-4` on mobile. Use dividers only between major bands.

**B-23. The About page is thin.**
- **What's wrong:** two paragraphs, no person, no "why balloons", no towns, no house rules.
- **Fix:** once she approves, add the coast-local story (she lives here and doesn't drive in from Salem), the house rules line, and links to How it works and Policies.

**B-24. 768 layout.**
- **What's wrong:** at 768 the home doors are two columns with tall placeholders. That's fine. The path-page opening stacks hero below text, which is good. No overflow at 768 or 1440.
- **Minor:** at 1440 the gallery's large empty panels dominate the home (`routes/home-1440.png`), the same problem as B-1.

**B-25. Questions answers link to guides inconsistently.**
- **What's wrong:** "See our guide on how long balloons last" is linked, but the helium, latex and travel answers don't link to their Policies sections.
- **Fix:** add the links.

**B-26. `/shot-list` and `/prototype/home` are reachable in the production build.**
- **Where:** `/shot-list` is in `dist/client`. It has `noindex` and is filtered from the sitemap, but anyone can open it.
- **Fix:** acceptable as a working page, but consider building it in dev only.

### Consistency notes

- **The enquiry CTA has five labels:** "Start an enquiry", "Plan a celebration", "Talk about your wedding", "tell us about it" and "Send enquiry". The variety is intentional per path, which is fine. But the nav says "Enquire" while the pages say "Start an enquiry". Pick one verb pair.
- **Heading voice.**
  - **Sentence-style headings with a full stop:** "Colour for the party.", "Quiet colour for the coast.", "Made by hand, on the coast.", "Tell us about your day."
  - **Headings that break the style:** "The questions people ask first" has no full stop. The Guides H1 is just "Guides".
- **Spelling.** British spellings ("colour", "enquire") are used for a US (Oregon) audience. That may be intentional brand voice, but US searchers type "inquire" and "color" (SEO workstream).

---

## Mapping to the parallel workstreams

| Finding | Belongs to |
|---|---|
| B-5, B-6, B-9, B-10, B-12 (per-card CTA) | Enquiry-form workstream |
| B-2, B-17, B-18, B-22 | Homepage first-screen prototypes |
| B-4 (Enquire as button), mobile nav | Sticky phone Enquire button / design system |
| B-7 (reviews block) | Reviews workstream |
| B-1, B-18, B-24 | Gallery workstream |
| B-6, B-19, B-21, B-22 | Design-system polish |
| B-11, B-25, US spelling, the AI-quotable plain-text facts | SEO workstream |
| B-3, B-8, B-13, B-14, B-15, B-16, B-23, persona pages (property managers, venues, businesses) | Nobody yet: content and IA. B-3, B-15 and B-23 need the owner's decisions |

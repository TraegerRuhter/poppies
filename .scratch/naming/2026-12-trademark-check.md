# Trademark check: POPPIE vs "Poppies"

Status: needs-attorney
Date: 2026-12-23

**This is general information to take to a trademark attorney. It is not legal
advice.** Nobody here is a lawyer. The point of this file is to make one paid
hour with an attorney short and useful.

**Bottom line.** A California balloon-decor company owns a live federal
registration for POPPIE for balloon decor services, filed in September 2023.
"Poppies" is close to POPPIE in look, sound and feel, and her services are the
same. The likely outcome is that "Poppies" can't be registered for balloon decor
and is open to challenge, unless an attorney finds a reason it isn't.

## How this was checked

- **TSDR record:** read directly today. The fetch tool couldn't reach
  `tsdr.uspto.gov`, but a plain HTTPS request from the shell could. The page was
  generated "on 2026-12-23 17:14:07 EST" ([TSDR, serial 98162236][tsdr]).
- **USPTO search:** queried directly. The public Trademark Search app at
  `tmsearch.uspto.gov` runs on a search API. Its address is in the app's own
  `configuration.json` (`serviceUrlSearchElastic`). Every "live", "registered"
  and goods/services statement in sections 1, 3 and 4 comes from that API's
  answers today, unless it says otherwise. To check any of them by hand, search the
  serial number at [tmsearch.uspto.gov][tmsearch].
- **USPTO guidance and statute:** fetched from `www.uspto.gov`. The TMEP site
  (`tmep.uspto.gov`) and law sites (Cornell, govinfo, uscode.house.gov) are
  blocked from this session. TMEP points are cited from WebSearch summaries of
  USPTO-hosted TMEP pages, and are marked that way.
- **Oregon checks:** WebSearch only. The Oregon Secretary of State registry is
  still blocked from this session and was **not** searched
  ([earlier file](poppies-name-collision.md), "What I could not determine").

---

## 1. What the registration is

In plain words: a company in Carlsbad, California owns the word POPPIE for
designing and arranging balloon decor at events, across the whole US. The
government has approved it and it's in force.

| Field | What the record says |
| --- | --- |
| Mark | POPPIE, in standard characters, so the word is protected in any font, size or color |
| Serial / registration | 98162236 / 7388105 |
| Filed | 1 Sep 2023 |
| Registered | 14 May 2024, Principal Register |
| Status | LIVE, "Registration/Issued and Active" |
| Services | Class 042: "special event styling services, namely, custom design and arrangement of balloon decor and non-floral decorative elements within special event spaces" |
| First use | 1 Sep 2023, anywhere and in commerce |
| Basis | Use (not intent-to-use) |
| Owner | Gather and Pop LLC, a California LLC, 2502 Wellspring Street, Carlsbad, CA 92010 |
| Attorney of record | Daniel Armstrong (Riptide Law, Vista, CA) |
| History | One examiner's objection (non-final action, 23 Oct 2023), answered 21 Jan 2024. Published for opposition 27 Feb 2024. No opposition shown. Registered 14 May 2024 |

Source for the whole table: [TSDR, serial 98162236][tsdr].

Two more facts from the USPTO search API:

- **The same owner holds a family of balloon marks.** Gather and Pop LLC also owns
  GATHER & POP (reg. 6612556 and 7309193), a mark with no word element listed, likely a logo (reg. 7336230), all for
  the same Class 042 balloon decor services. It also owns LET'S GLOW (reg.
  7766694) and MOONLIGHT MARQUEE (reg. 7814700) in Class 041. So the owner is
  active, has an attorney, and registers its brands.
- **The old "Class 28 party balloons" detail in the earlier file is wrong.** The
  registration covers services only, in Class 042. The earlier file had this from
  search snippets ([earlier file](poppies-name-collision.md), "New finding").

Dates that will matter (from the statute, applied to a 14 May 2024
registration):

- **Until 14 May 2029**, anyone harmed by the registration can petition to cancel
  it on any ground, for example earlier use ([15 U.S.C. § 1064(1)][statutes]).
- **After five years of continuous use**, the owner can file to make its right to
  use the mark "incontestable", except against earlier state-law rights
  ([15 U.S.C. § 1065][statutes]).
- **Between 14 May 2029 and 14 May 2030**, the owner must file a declaration of
  use, or the registration is cancelled ([15 U.S.C. § 1058(a)(1)][statutes]). If
  they stop using it, it can lapse. Don't plan around that.

## 2. What it likely means for "Poppies"

### How the USPTO decides "likelihood of confusion"

- The test asks whether customers would think two businesses' services come from
  the same source. It's the most common reason the USPTO refuses to register a
  mark ([USPTO: Likelihood of confusion][loc]).
- The USPTO looks at two main things: **how similar the marks are** and **how
  related the goods or services are** ([USPTO: Likelihood of confusion][loc]).
  The examiners' manual (TMEP § 1207.01) calls these the two key factors out of
  the thirteen "du Pont" factors. Other factors count when there's evidence on
  them, and there's "no mechanical test" (TMEP § 1207.01, per WebSearch summary of
  [USPTO-hosted TMEP][tmep1207]; not fetched).
- **Marks:** they don't need to be identical. Similar sound, appearance or
  meaning, or a similar commercial impression, can be enough
  ([USPTO: Likelihood of confusion][loc]). The TMEP compares marks "in their
  entireties as to appearance, sound, connotation and commercial impression,"
  through the eyes of an average buyer who remembers a general impression. A
  match on one of these alone can be enough (TMEP § 1207.01(b), per WebSearch
  summary of [USPTO-hosted TMEP][tmep1207b]; not fetched).
- **Services:** they're related if they're the same, competing, used by the same
  buyers, advertised together, or offered by the same kind of business. Related
  services travel in "similar channels of trade" ([USPTO: Likelihood of
  confusion][loc]).
- Marks are compared as written in the registration, not as used in real life
  (TMEP § 1207.01(b), per WebSearch summary of [USPTO-hosted TMEP][tmep1207b]).
  POPPIE is in standard characters, so a different logo or font doesn't help
  ([TSDR][tsdr]; [USPTO: Likelihood of confusion][loc]).

### Applied to POPPIE vs Poppies

This is a layperson's reading for discussion. The attorney's view decides.

| Factor | POPPIE (registered) | Poppies (hers) | Reading |
| --- | --- | --- | --- |
| Sight | P-O-P-P-I-E | P-O-P-P-I-E-S | Same six letters, plus an "S" |
| Sound | "POP-ee" | "POP-eez" | Almost the same aloud. One trailing sound apart |
| Meaning | A pet form of "poppy" or "pop" | The flower, plural; also suggests balloons popping | Both read as the poppy word |
| Commercial impression | A cute, playful one-word name | A cute, playful one-word name | Very close |
| Services | Custom design and arrangement of balloon decor at events | Custom balloon garlands, arches and installations at events | **The same service** |
| Buyers and channels | Party and wedding customers, online, event vendors | The same | The same kind of buyer and the same channels |
| Geography | California | Oregon | **Doesn't help much.** A federal registration covers the whole country (see below) |

How it seems likely to play out:

- **If she applied to register "Poppies" for balloon decor, a refusal looks
  likely.** The examiner searches registered marks and refuses when a similar mark
  covers related services ([USPTO: Likelihood of confusion][loc]). Here the
  services are identical and the words differ by one letter.
- **Using it without registering isn't safe either.** The owner could object,
  send a demand letter, or sue for infringement. The registration gives them a
  legal presumption that they own the mark, and the right to sue in federal court
  ([USPTO: Why register your trademark?][why]).
- **What could cut the other way** (questions for the attorney, not
  conclusions): whether the crowd of other "poppy" marks in party and event
  services weakens POPPIE (see section 3), and whether the owner would actually
  care about a one-person Oregon studio. Neither is something to bet a sign and a
  domain on.

### Nationwide priority from the filing date

- Once a mark is registered on the Principal Register, its **filing date** counts
  as "constructive use" nationwide. The owner has priority across the country
  from that date, for the listed services. The exception is anyone who **used**
  the mark (or applied for it) before that date and hasn't abandoned it
  ([15 U.S.C. § 1057(c)][statutes]).
- For POPPIE, that date is **1 September 2023** ([TSDR][tsdr]).
- USPTO says a federal registration "creates rights throughout the entire
  United States" ([USPTO: Why register your trademark?][why]).

### Common-law rights: what earlier use would and wouldn't give her

- Common-law rights come from actually using a mark in business, in a particular
  area. They can usually be enforced only where the mark is used ([USPTO: Why
  register your trademark?][why]). Earlier common-law use "may affect the rights
  provided by" a later federal registration ([USPTO: Comprehensive clearance
  search][clear]).
- **If she had used "Poppies" for balloon decor before 1 Sep 2023**, the
  statute gives a limited defense. It covers someone who adopted the mark without
  knowing of the registrant and used it continuously from before the
  constructive-use date. **It applies "only for the area in which such
  continuous prior use is proved"** ([15 U.S.C. § 1115(b)(5)][statutes]). In
  practice that means her own local area, frozen roughly where it was. It's not
  the whole coast or Oregon or the internet. She could also petition to cancel by
  14 May 2029 based on priority ([15 U.S.C. § 1064(1)][statutes]). An attorney
  would need proof: dated invoices, posts and photos.
- **If she had not**, which is what the plan suggests (Poppies is described as a
  "new" studio and a "working name" in the [website decisions][dec] and
  [the plan][plan]), she has **no earlier rights** to set against POPPIE. Any use
  from now on starts years after their 2023 priority date.
- **An Oregon business-name filing doesn't fix this.** A business or assumed name
  registration isn't the same as trademark rights. A domain name doesn't give
  trademark rights either ([USPTO: Trademark process][process]). Oregon state
  trademark registration creates rights in Oregon only ([USPTO: Why register your
  trademark?][why]). It can't beat an earlier federal registration.

### What to ask the attorney

1. With POPPIE (reg. 7388105) live for identical services, is "Poppies" usable at
   all for balloon decor in Oregon? Is it registrable?
2. Does the plural "S", or adding a word ("Poppies Studio", "Poppies of the
   Coast"), change anything? Or would the added words be seen as weak, as in the
   DETROIT ATHLETIC CO. / CLUB example (TMEP § 1207.01(b), per WebSearch summary
   of [USPTO-hosted TMEP][tmep1207b])?
3. Does the number of other "poppy" party and event marks weaken POPPIE enough
   to matter?
4. Did she use "Poppies" for paid balloon work before 1 Sep 2023? If so, what
   proof would count, and what area would it cover?
5. What's the realistic risk if she uses it without registering: a letter, a
   lawsuit, or nothing? What would a forced rename cost at month 6 vs today?
6. Is a letter to Gather and Pop's attorney asking for consent worth trying?
   (The attorney decides this, not us. Don't contact them.)
7. For a new name: will the attorney run or order a full clearance search, and
   in which classes should she file (the balloon-decor registrations here use 042,
   037 and 028; event planning uses 041)?

## 3. Other live marks to know about

From the USPTO search API today. "Live" means pending or registered. Each line
gives the serial number so it can be checked at [tmsearch.uspto.gov][tmsearch].

### Poppy / Poppies / Poppie marks near balloons and events

| Mark | Serial / reg. | Status | Owner | Covers | Why it matters |
| --- | --- | --- | --- | --- | --- |
| **POPPIE** | 98162236 / 7388105 | Registered | Gather and Pop LLC, CA | Class 042 balloon decor styling | **The blocker** (section 1) |
| **POPPY & CO.** | 99455659 / 8271218 | Registered | Poppy and Companies LLC, Michigan | Class 028: balloons, party balloons, balloon arches, balloon decorating craft sets | A second poppy mark for balloon arches. This is the Michigan balloon studio in the earlier file |
| **HELLO POPPIE THE PARTY BOUTIQUE** | 99811716 | Pending; examiner's objection ("non-final action") mailed | Christina Shires Lundeen | Class 043 party venue rental "with venue styling, decorations, backdrops…" | Another party-styling business using POPPIE. Its objection isn't public in this search; it may or may not cite POPPIE |
| **PINE & POPPY** | 90523031 / 6769438 | Registered | Pine & Poppy LLC, Idaho | Class 043 furniture rental and lighting "for decorating parties, weddings, and special events" | Event-decor rentals; shows the crowding |
| **POPPIES** | 98930549 | Pending (extension granted) | Poppies Studios, CA | Class 041 live shows and media production; cards; clothes | The bare word POPPIES, but for film and shows, not decor |
| **POPPIES STUDIOS** | 98556662 / 7689076 | Registered | Poppies Studios, CA | Class 041 media production | Not event decor, but takes "Poppies Studio(s)" off the table as a fix |
| POPPY'S FLOWER BAR | 99038495 | Pending | Poppy's Flower Bar, LLC, Kentucky | Class 043 | Florist/event-adjacent |
| POPPY JAR FLOWERS | 98961602 / 7923843 | Registered | Poppy Jar Flowers, Maryland | Classes 031, 035, 041, 044 | Florist; confirms the florist crowding in the earlier file |

### "Pop" marks for balloon decor

This matters for taglines and any "pop" fallback name. The category is crowded.

| Mark | Serial / reg. | Status | Owner | Covers |
| --- | --- | --- | --- | --- |
| GATHER & POP | 90537526 / 6612556 and 97766064 / 7309193 | Registered | Gather and Pop LLC, CA | Class 042 balloon decor (same owner as POPPIE) |
| AMARIS POP | 90398502 / 6811241 | Registered | Amaris Pop, LLC, Michigan | Class 042 custom balloon decorations |
| POPPIN' | 90306299 / 6849133 | Registered | Poppin' Cleveland LLC, Ohio | Class 037 "Balloon installations for others" |
| POP CULTURE BALLOON CO. | 97786109 / 7874476 | Registered | Oklahoma LLC | Class 035 online store for party supplies and balloon installations |
| POP & DROP | 99516925 / 8585029 | Registered | Kelsey Harrison | Class 028 balloon arches |
| MAGNOLIA & POP | 50078823 | Pending | Magnolia & Pop LLC, Louisiana | Class 028 party balloons |
| PIPPY'S POPPIN BALLOONS | 90448728 / 6710131 | Registered | Antionette Logan | Class 028 balloons; balloon delivery |
| POPPED EVENT PLANNING | 97577843 / 7325224 | Registered | Florida LLC | Class 041 party and event planning |

### A POP OF COLOR: now dead

- **A POP OF COLOR**, serial 97240654, owned by RoxyB Ventures, LLC (Texas),
  covered balloons and balloon design services. It is now **ABANDONED, "failure to
  respond or late response"** (USPTO search API).
- That updates the [earlier file](poppies-name-collision.md), which had its status
  as unknown. Abandoned means no federal registration. It doesn't prove the owner
  stopped using it. The tagline "A pop of colour" is still a poor fit next to
  POPPIE and the "pop" marks above.

### What wasn't covered

- These were word searches on the main poppy and pop spellings plus a sweep of
  Classes 035, 041, 042 and 043. Design-only marks, sound-alikes the search didn't
  catch, state registrations and unregistered businesses aren't included.
- This is **not a clearance search** ([USPTO: Comprehensive clearance
  search][clear]).

## 4. Name options if she needs one

Brief: restrained, gallery-quiet, coastal. No "pop" words. No cutesy register:
"no script or handwriting typefaces", "nothing bouncing, nothing floating"
([website decisions][dec], §8). Names already used for menu pieces (The Tideline,
The Headland, The Arrival, The Cloud) were left out so the studio name doesn't
collide with its own products ([the plan][plan]).

**A knock-out search is not clearance.** It only looks for obvious, identical
problems. It doesn't find sound-alikes, state marks or businesses without a web
presence. The Oregon SOS registry was not searched (blocked). Any name she picks
still needs the attorney's clearance.

How each check was done:

- **USPTO:** live marks with the name as a word (spelling variants included), then
  filtered for goods or services mentioning balloons, parties, events, weddings,
  decor, styling, flowers or rentals. Source: the USPTO search API, today.
- **Oregon:** WebSearch for the name with Oregon plus event or balloon terms.
  WebSearch tends to ignore quotes, so this is a weak check.

| # | Name | Why it fits | USPTO knock-out | Oregon knock-out (WebSearch) |
| --- | --- | --- | --- | --- |
| 1 | **Buoyant** | Air that holds things up; the sea that floats them. One calm word | Searched, nothing obvious found. 15 live BUOYANT marks, none for events or decor. Nearest: BUOYANT (reg. 7034012), tech installation and consulting | Searched, nothing obvious found ([search][ws-buoyant]; [national][ws-buoyant2]) |
| 2 | **Seastack** | The coast's own landform: tall, sculptural, still. Her figure work as a landmark | Searched, nothing obvious found. 3 live: SEASTACK (reg. 8351081, machines/software), SEASTACK (pending 99088637, Class 042 tech), SEA STACK (reg. 4770421, wine) | Searched, nothing obvious found ([search][ws-seastack]; [national][ws-seastack2]) |
| 3 | **Still Air** | The calm before guests arrive. Also quietly says "nothing released" | Searched, nothing obvious found. 1 live mark contains it: STATIC AIRE STILL AIR IONIZER (reg. 5240580, Class 009) | Searched, nothing obvious found ([search][ws-stillair]) |
| 4 | **Driftlight** | Light on driftwood and water. Warm, quiet, gallery-like | Searched, nothing obvious found. 1 live: DRIFTLIGHT (reg. 3737541, Class 009) | Searched, nothing obvious found ([search][ws-driftlight]) |
| 5 | **Littoral** | The shore zone between tides. Reads like a gallery name | Searched, nothing obvious found. 3 live, all tech or power | Searched, nothing obvious found ([search][ws-littoral]; [national][ws-littoral2]). **Downside:** hard to spell and say, and easily confused with "literal" |
| 6 | **Ebb & Air** | Tide and balloons in two short words | Searched, no identical mark. **Note:** EBB CREATIVE MARKETING (reg. 6941119) covers event planning for marketing, and THE EBB EFFECT (reg. 8101591) covers hosting social events. Not identical, but shares "EBB" in an event context | Searched, nothing obvious found ([search][ws-ebb]) |
| 7 | **Saltlight** | Coast light through sea air | Searched, no identical mark. SALT + LIGHT (reg. 6292659) covers an app for booking faith events; SALT & LIGHT HAIR CO. covers salon styling. Different words, but close | Searched, nothing obvious found ([search][ws-saltlight]) |
| 8 | **Cloudbreak** | A surf break, and a cloud breaking open. Big-installation energy | Searched, nothing obvious found. 21 live; event-word hits were pharmaceuticals and a mental-health initiative | Searched, nothing obvious found ([search][ws-cloudbreak]) |
| 9 | **Spindrift** | Sea spray blown off waves. Light and coastal | **Caution.** SPINDRIFT (reg. 6325869), Spindrift Beverage Co., covers "party games" in Class 028, the class balloons are in. A large brand | Searched, no business found. Streets named Spindrift in Depoe Bay and Manzanita ([search][ws-spindrift]) |
| 10 | **Fairweather** | Coastal forecast word; calm, kind, a little old-fashioned | Searched, nothing obvious found. FAIRWEATHER (pending 50254125) covers beauty and hairstyling | Searched, nothing obvious found ([search][ws-fairweather]) |
| 11 | **Lightkeeper** | The coast's lighthouses (Yaquina Head, Heceta Head). Care and constancy | **Caution.** LIGHTKEEPER (pending 50173260), Atlas Bay Services, Classes 009/016/025/041/042. Not events, but a broad new filing | Heceta Head's B&B runs in the old "Keeper's House" and hosts events ([search][ws-lightkeeper]). Not the same name, but nearby in meaning |
| 12 | **Whitecap** | Wave tops; white balloons on blue | **Caution.** WHITE CAP (several registrations), White Cap Supply, a large construction-supply brand that includes equipment rental. Unrelated, but well known | Searched, nothing obvious found ([search][ws-whitecap]) |

Recommended shortlist for the attorney: **Buoyant, Seastack, Still Air,
Driftlight.** Each came back clean on both quick checks, and none uses a "pop"
or "poppy" word. Littoral was also clean but is harder to say.

Domains weren't checked (no WHOIS access, per the [earlier file](poppies-name-collision.md)).

## 5. What to do next, in order

1. **Book one hour with an Oregon trademark attorney.** Bring this file and the
   [earlier collision file](poppies-name-collision.md). The USPTO points people
   to its page on hiring a US-licensed attorney ([USPTO: Why register your trademark?][why]).
2. **Before the hour, collect any proof of earlier use** of "Poppies" for
   balloon work: dated invoices, posts, photos, messages. Anything before 1 Sep
   2023 matters most ([15 U.S.C. §§ 1057(c), 1115(b)(5)][statutes]). If there's
   none, say so. It shortens the conversation.
3. **Ask the questions in section 2.** Leave with a yes or no on "Poppies".
4. **If no: pick two or three names** from section 4 and ask the attorney for a
   proper clearance search on them. The USPTO says a full clearance search covers
   federal, state, business-name, domain and internet sources ([USPTO:
   Comprehensive clearance search][clear]).
5. **Run the free Oregon SOS business-name search** for the final name. It's
   still blocked from this session; a person can do it in a browser at
   https://sos.oregon.gov/business/pages/find.aspx.
6. **Only then** register the business name and buy the domain, in her name
   (per the [website decisions][dec]).
7. **Then** consider a federal application for the chosen name, filed by or with
   the attorney.

**Don't buy or file yet:**

- No domain, signs, vehicle wrap, printed cards, logo work or merch under
  "Poppies".
- No Oregon assumed business name filing for "Poppies". It wouldn't protect her
  and it would put the name on record.
- No "pop" tagline ("A pop of colour", "Pop art for the coast"). The balloon
  category is full of "pop" marks (section 3).
- Don't contact Gather and Pop or their attorney. If a consent request makes
  sense, the attorney sends it.
- The website keeps working: the name is one config value ([website
  decisions][dec], "Open items").

---

## Sources

Fetched directly today:

- [tsdr]: https://tsdr.uspto.gov/statusview/sn98162236 — USPTO TSDR, POPPIE, serial 98162236 (page generated 2026-12-23)
- [tmsearch]: https://tmsearch.uspto.gov/ — USPTO Trademark Search. Searched through its API at `https://tmsearch.uspto.gov/prod-stage-v1-0-0/tmsearch`, the address in its `configuration.json`
- [loc]: https://www.uspto.gov/trademarks/search/likelihood-confusion — USPTO, "Likelihood of confusion" (last updated 30 Nov 2023)
- [why]: https://www.uspto.gov/trademarks/basics/why-register-your-trademark — USPTO, "Why register your trademark?"
- [clear]: https://www.uspto.gov/trademarks/search/comprehensive-clearance-search-similar-trademarks — USPTO, "Comprehensive clearance search for similar trademarks"
- [process]: https://www.uspto.gov/trademarks/basics/trademark-process — USPTO, "Trademark process"
- [statutes]: https://www.uspto.gov/sites/default/files/trademarks/law/Trademark_Statutes.pdf — USPTO, "Trademark Rules and Statutes" (the compilation is dated 25 Nov 2013; the attorney should confirm current text, though these sections are long-standing): §§ 7(c) [15 U.S.C. 1057(c)], 8 [1058], 14 [1064], 15 [1065], 33(b)(5) [1115(b)(5)]

From WebSearch summaries only (the TMEP site is blocked from this session):

- [tmep1207]: https://tmep.uspto.gov/RDMS/TMEP/print?href=TMEP-1200d1e5044.html&version=current — TMEP § 1207.01
- [tmep1207b]: https://mpep.uspto.gov/RDMS/TMEP/print?version=current&href=TMEP-1200d1e5395.html — TMEP § 1207.01(b)

WebSearch knock-out checks (search result pages, 2026-12-23):

- [ws-buoyant]: https://www.gigsalad.com/Event-Services/Balloon-Decor/OR — Oregon balloon decor listings, no "Buoyant"
- [ws-buoyant2]: https://www.bizbash.com/event-decor/balloon-decor-ideas — national balloon-studio results, no "Buoyant"
- [ws-seastack]: https://visittheoregoncoast.com/cities/newport/dine/sea-bres/ — nearest Oregon result (Sea-Bre's), no "Seastack"
- [ws-seastack2]: https://www.partyslate.com/vendors/balloon-design-studio — national balloon-studio results, no "Seastack"
- [ws-stillair]: https://bigredstudio.com/studio/ — Oregon studio results, no "Still Air"
- [ws-driftlight]: https://traveloregon.com/plan-your-trip/guides-tours/guides-charters/drift-northwest-fishing/ — nearest Oregon results ("Drift…"), no "Driftlight"
- [ws-littoral]: https://industry.traveloregon.com/opportunities/programs-initiatives/oregon-tourism-studios/oregon-coast — Oregon coast results, no "Littoral"
- [ws-littoral2]: https://www.partyslate.com/vendors/balloon-elevations — national balloon results, no "Littoral"
- [ws-ebb]: https://www.ebbandfloliving.co.uk/pages/timeline — nearest results (UK "Ebb & Flo"), no "Ebb & Air"
- [ws-saltlight]: https://jacobsensalt.com/pages/about-jacobsen-salt-co — nearest Oregon result (salt), no "Saltlight"
- [ws-cloudbreak]: https://traveloregon.com/things-to-do/events/balloons-over-bend/ — Oregon balloon events, no "Cloudbreak"
- [ws-spindrift]: https://www.redfin.com/sitemap/OR/97341/street/Spindrift — Spindrift street, Depoe Bay; no Spindrift business found
- [ws-fairweather]: https://www.gigsalad.com/Event-Services/Balloon-Decor/OR — Oregon balloon decor listings, no "Fairweather"
- [ws-lightkeeper]: https://www.hecetalighthouse.com/events — Heceta Lighthouse B&B (Keeper's House) events page
- [ws-whitecap]: https://pelicanbrewing.com/?p=6229 — Oregon coast event results, no "Whitecap"

Repo context: [the plan][plan], [website decisions][dec], [earlier collision file](poppies-name-collision.md).

[tsdr]: https://tsdr.uspto.gov/statusview/sn98162236
[tmsearch]: https://tmsearch.uspto.gov/
[loc]: https://www.uspto.gov/trademarks/search/likelihood-confusion
[why]: https://www.uspto.gov/trademarks/basics/why-register-your-trademark
[clear]: https://www.uspto.gov/trademarks/search/comprehensive-clearance-search-similar-trademarks
[process]: https://www.uspto.gov/trademarks/basics/trademark-process
[statutes]: https://www.uspto.gov/sites/default/files/trademarks/law/Trademark_Statutes.pdf
[tmep1207]: https://tmep.uspto.gov/RDMS/TMEP/print?href=TMEP-1200d1e5044.html&version=current
[tmep1207b]: https://mpep.uspto.gov/RDMS/TMEP/print?version=current&href=TMEP-1200d1e5395.html
[ws-buoyant]: https://www.gigsalad.com/Event-Services/Balloon-Decor/OR
[ws-buoyant2]: https://www.bizbash.com/event-decor/balloon-decor-ideas
[ws-seastack]: https://visittheoregoncoast.com/cities/newport/dine/sea-bres/
[ws-seastack2]: https://www.partyslate.com/vendors/balloon-design-studio
[ws-stillair]: https://bigredstudio.com/studio/
[ws-driftlight]: https://traveloregon.com/plan-your-trip/guides-tours/guides-charters/drift-northwest-fishing/
[ws-littoral]: https://industry.traveloregon.com/opportunities/programs-initiatives/oregon-tourism-studios/oregon-coast
[ws-littoral2]: https://www.partyslate.com/vendors/balloon-elevations
[ws-ebb]: https://www.ebbandfloliving.co.uk/pages/timeline
[ws-saltlight]: https://jacobsensalt.com/pages/about-jacobsen-salt-co
[ws-cloudbreak]: https://traveloregon.com/things-to-do/events/balloons-over-bend/
[ws-spindrift]: https://www.redfin.com/sitemap/OR/97341/street/Spindrift
[ws-fairweather]: https://www.gigsalad.com/Event-Services/Balloon-Decor/OR
[ws-lightkeeper]: https://www.hecetalighthouse.com/events
[ws-whitecap]: https://pelicanbrewing.com/?p=6229
[plan]: ../plan/the-plan.md
[dec]: ../website/decisions.md

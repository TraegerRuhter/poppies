# The print kit

Five pieces, built from one script so the name and contact details are set in
one place. **Don't send any of them to a printer until the name is cleared**
(`../naming/2026-12-trademark-check.md`), insurance is in place (the property
manager and venue sheets promise a certificate), and the review link exists.

| File | What it is | Size |
| --- | --- | --- |
| `out/business-card.pdf` | Front and back | 3.5 × 2 in |
| `out/review-card.pdf` | Left at every install, with the review QR code (`../ideas/drafts/review-kit.md`) | A6 |
| `out/property-managers.pdf` | The Arrival, for rental managers, written around their turnovers (`../ideas/research/16`) | Letter |
| `out/standing-order.pdf` | The shop window leave-behind, with the coast's calendar | Half letter |
| `out/venue-sheet.pdf` | How she works in a venue: insurance, no confetti, freestanding, teardown by the cut-off | Letter |

The PNGs beside them are previews. Bracketed red text is a blank still to
fill.

## Rebuilding with the real details

```sh
npm install
node build.mjs --name "The name" --phone "541-000-0000" --email "hello@example.com" \
  --web "example.com" --review "https://g.page/r/..."
```

`--review` takes the link from the Google Business Profile (Read reviews →
Get more reviews → Share), and becomes the QR code. Playwright comes from
wherever it's installed; it isn't a dependency here.

## Also in this folder

- `pitches.md`: first emails, phone openers and visit scripts for each
  property manager, venue and event, with a tracking table.
- `content-pack.md`: a posting calendar to the end of March, 30 captions, a
  Reel template and twelve Google profile posts.

Both use `{NAME}` wherever the business name goes.

// The print kit: five pieces, built to PDF (for the printer) and PNG (to look at).
//
//   npm install
//   node build.mjs --name "Business name" --phone "541-..." --email "hello@..." \
//     --web "example.com" --review "https://g.page/r/..."
//
// Anything not given prints as a bracketed blank, so a proof is obvious.
// Don't send these to a printer until the name is cleared
// (../naming/2026-12-trademark-check.md).

import { createRequire } from 'node:module';
import QRCode from 'qrcode';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
// Playwright is used from wherever it's installed (it isn't a kit dependency,
// because it brings its own browser).
const { chromium } = createRequire(import.meta.url)('playwright');
const arg = (k) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : undefined; };
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const blank = (v, label) => (v ? esc(v) : `<span class="blank">[${label}]</span>`);

const NAME = arg('name');
const PHONE = blank(arg('phone'), 'phone');
const EMAIL = blank(arg('email'), 'email');
const WEB = blank(arg('web'), 'website');
const REVIEW = arg('review');

const font = async (pkg, file) => (await readFile(join(here, 'node_modules/@fontsource', pkg, 'files', file))).toString('base64');
const faces = [
  ['Fraunces', 400, await font('fraunces', 'fraunces-latin-400-normal.woff2')],
  ['Fraunces', 500, await font('fraunces', 'fraunces-latin-500-normal.woff2')],
  ['Inter', 400, await font('inter', 'inter-latin-400-normal.woff2')],
  ['Inter', 500, await font('inter', 'inter-latin-500-normal.woff2')],
  ['Inter', 600, await font('inter', 'inter-latin-600-normal.woff2')],
].map(([f, w, b]) => `@font-face{font-family:'${f}';font-weight:${w};src:url(data:font/woff2;base64,${b}) format('woff2')}`).join('');

const qr = REVIEW
  ? await QRCode.toString(REVIEW, { type: 'svg', margin: 0, color: { dark: '#2a2622', light: '#0000' } })
  : '<div class="qr-blank">QR code<br>for the review link</div>';

// The site's identity: warm paper, ink, one red accent (src/styles/global.css).
const CSS = `${faces}
*{box-sizing:border-box;margin:0}
html,body{background:#fffdf9;color:#2a2622;font:400 10pt/1.45 Inter,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,.display{font-family:Fraunces,Georgia,serif;font-weight:500;letter-spacing:-.01em;line-height:1.08}
.page{position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
.page:last-child{break-after:auto}
.mark{display:inline-block;width:.42em;height:.42em;border-radius:50%;background:#d2452f;vertical-align:.12em;margin-right:.28em}
.mute{color:#6f675e}
.blank{color:#d2452f;font-style:italic}
.rule{height:1px;background:#e2dbd1}
.house{display:flex;flex-wrap:wrap;gap:.3em 1.2em;color:#6f675e;font-size:.85em}
.house span::before{content:'●';color:#d2452f;font-size:.6em;vertical-align:.25em;margin-right:.5em}
.qr-blank{width:100%;height:100%;border:1.5px dashed #b3a591;display:grid;place-items:center;text-align:center;color:#8a7d6c;font-size:8pt;line-height:1.3}
.qr svg{width:100%;height:100%;display:block}
table{border-collapse:collapse;width:100%}
td,th{text-align:left;vertical-align:top;padding:5pt 8pt 5pt 0;border-bottom:1px solid #e2dbd1}
th{font-weight:600}
ol,ul{padding-left:1.1em}
li{margin-bottom:3pt}
.garland{display:block;width:100%;height:auto}
`;

// A garland, drawn the same way each time, in the brand's palette.
function garland(w, h, seed = 7, colours = ['#d2452f', '#f0d9c6', '#2a2622', '#e98e72', '#efe8dd']) {
  let a = seed;
  const r = () => ((a = (a * 16807) % 2147483647) / 2147483647);
  const out = [];
  for (let i = 0; i <= 34; i++) {
    const t = i / 34, x = t * w, y = h * 0.42 + Math.sin(t * Math.PI) * h * 0.22;
    for (let k = 0; k < 3; k++) {
      const rad = (r() < 0.15 ? 0.2 : 0.07 + r() * 0.08) * h;
      out.push([x + (r() - 0.5) * h * 0.2, y + (r() - 0.5) * h * 0.4, rad, colours[Math.floor(r() * colours.length)]]);
    }
  }
  out.sort((p, q) => q[2] - p[2]);
  return `<svg class="garland" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></radialGradient></defs>${out
    .map(([x, y, rr, c]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="${c}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr.toFixed(1)}" fill="url(#g)"/>`)
    .join('')}</svg>`;
}

const HOUSE = '<div class="house"><span>Built with air</span><span>Nothing released</span><span>Everything collected</span><span>Contains natural latex</span></div>';
// The name is the one value with no default: it isn't settled yet.
const name = blank(NAME, 'name');

const PIECES = [
  {
    file: 'business-card', w: '3.5in', h: '2in', note: 'Business card, front and back, 3.5 × 2 in',
    html: `
<div class="page" style="width:3.5in;height:2in;padding:.2in .22in;justify-content:space-between">
  <div class="display" style="font-size:19pt"><span class="mark"></span>${name}</div>
  <div><div style="font-weight:500">Balloon installations</div><div class="mute">The central Oregon coast, Lincoln City to Yachats</div></div>
</div>
<div class="page" style="width:3.5in;height:2in;padding:.2in .22in;justify-content:space-between;background:#2a2622;color:#f6f2ec">
  <div style="font-size:8.5pt;line-height:1.6">${PHONE}<br>${EMAIL}<br>${WEB}</div>
  <div style="font-size:7.5pt;color:#cfc6ba">Built with air. Nothing released.<br>Everything collected.</div>
</div>`,
  },
  {
    file: 'review-card', w: '105mm', h: '148mm', note: 'The card left at every install, A6',
    html: `
<div class="page" style="width:105mm;height:148mm;padding:9mm 9mm 8mm">
  <div style="margin:-9mm -9mm 4mm">${garland(420, 120, 11)}</div>
  <h1 style="font-size:21pt">Thank you for having us.</h1>
  <p style="margin-top:4mm">If you have a moment after the celebration, a few words about it help other families on the coast find us.</p>
  <div style="display:flex;gap:5mm;align-items:center;margin-top:auto">
    <div class="qr" style="width:27mm;height:27mm;flex:none">${qr}</div>
    <div class="mute" style="font-size:8.5pt">Point your phone's camera at the code to leave a review. It takes a minute, and it's entirely up to you.</div>
  </div>
  <div class="rule" style="margin:5mm 0 3mm"></div>
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="display" style="font-size:11pt"><span class="mark"></span>${name}</span><span class="mute" style="font-size:8pt">${WEB}</span></div>
</div>`,
  },
  {
    file: 'property-managers', w: '8.5in', h: '11in', note: 'For property managers: The Arrival, one page',
    html: `
<div class="page" style="width:8.5in;height:11in;padding:.6in .7in">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="display" style="font-size:15pt"><span class="mark"></span>${name}</span><span class="mute">For property managers</span></div>
  <div style="margin:.25in -.2in .1in">${garland(900, 150, 3)}</div>
  <h1 style="font-size:32pt;max-width:6in">The celebration is already there when they open the door.</h1>
  <p style="font-size:12pt;margin-top:.15in;max-width:6.2in" class="mute">The Arrival is a surprise set up in your rental before check-in: a garland, a name or number piece, and a handwritten card. Guests book it for birthdays, anniversaries and reunions, often as a gift from someone who can't be there. We found no rental company on the central coast offering anything like it.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:.35in;margin-top:.3in">
    <div>
      <h2 style="font-size:15pt;margin-bottom:6pt">How it works with your turnovers</h2>
      <ol>
        <li><strong>The guest books with us</strong>, at least seven days ahead.</li>
        <li><strong>We confirm with you</strong>: the property, the arrival date, and your clean-done and check-in times.</li>
        <li><strong>You keep the code.</strong> Your team lets us in, or issues a one-time code, whichever you prefer.</li>
        <li><strong>We set up after the clean</strong>, usually in under an hour, and send you a photo.</li>
        <li><strong>We collect everything</strong> at the next turnover, before your housekeepers start. Nothing is attached to walls; nothing is left behind.</li>
      </ol>
    </div>
    <div>
      <h2 style="font-size:15pt;margin-bottom:6pt">What it means for you</h2>
      <ul>
        <li><strong>No work for your team</strong> beyond confirming the times.</li>
        <li><strong>A reason to book your homes</strong> for the occasions guests remember, and to book again.</li>
        <li><strong>Insured</strong>, with a certificate naming your company on request.</li>
        <li><strong>Air-filled, freestanding and swept up.</strong> No helium, no tape on paintwork, no fragments in the carpet.</li>
        <li><strong>A simple arrangement</strong>: a listing in your guest emails or guidebook, or a referral arrangement. We'll fit how you work.</li>
      </ul>
    </div>
  </div>
  <div style="margin-top:auto;display:grid;grid-template-columns:auto 1fr;gap:.35in;align-items:end">
    <div style="background:#2a2622;color:#f6f2ec;padding:.2in .28in"><div class="mute" style="color:#cfc6ba">The Arrival</div><div class="display" style="font-size:30pt">$395</div><div style="font-size:9pt;color:#cfc6ba">Set-up and collection included,<br>Lincoln City to Yachats</div></div>
    <div><p style="font-size:11pt"><strong>Let's try it on one property this spring.</strong> ${PHONE} · ${EMAIL} · ${WEB}</p>${HOUSE}</div>
  </div>
</div>`,
  },
  {
    file: 'standing-order', w: '5.5in', h: '8.5in', note: 'For shops: The Standing Order leave-behind, half letter',
    html: `
<div class="page" style="width:5.5in;height:8.5in;padding:.45in .45in .4in">
  <div class="display" style="font-size:12pt"><span class="mark"></span>${name}</div>
  <div style="margin:.15in -.45in .05in">${garland(600, 120, 21, ['#9fc9c0', '#f4f1ea', '#5d8f8a', '#d2452f', '#d8e8e2'])}</div>
  <h1 style="font-size:25pt">A fresh window, every month.</h1>
  <p class="mute" style="margin-top:8pt">A 10 foot piece in your window, changed with the coast's calendar. People notice a window that changes. Your neighbours will ask who did it.</p>
  <table style="margin-top:12pt;font-size:9pt">
    <tr><th>March</th><td>Spring break: bright, for families</td></tr>
    <tr><th>May–June</th><td>Graduations, then the Summer Kite Festival</td></tr>
    <tr><th>July</th><td>The Fourth</td></tr>
    <tr><th>September</th><td>The Fall Kite Festival</td></tr>
    <tr><th>October</th><td>Mushroom season and autumn colour</td></tr>
    <tr><th>December</th><td>The holiday strolls and lighted parades</td></tr>
  </table>
  <div style="margin-top:auto">
    <div style="display:flex;align-items:baseline;gap:8pt"><span class="display" style="font-size:28pt">$240</span><span>a month, installed and changed</span></div>
    <p class="mute" style="font-size:8.5pt;margin:4pt 0 10pt">Three-month minimum. Skip a month with a week's notice. Openings and ribbon-cuttings quoted separately.</p>
    <div class="rule" style="margin-bottom:8pt"></div>
    <div style="font-size:9pt">${PHONE} · ${EMAIL}</div>
  </div>
</div>`,
  },
  {
    file: 'venue-sheet', w: '8.5in', h: '11in', note: 'For venue coordinators: how we work in your space',
    html: `
<div class="page" style="width:8.5in;height:11in;padding:.6in .7in">
  <div style="display:flex;justify-content:space-between;align-items:baseline"><span class="display" style="font-size:15pt"><span class="mark"></span>${name}</span><span class="mute">For venue and event coordinators</span></div>
  <h1 style="font-size:32pt;margin-top:.35in;max-width:6in">How we work in your space.</h1>
  <p class="mute" style="font-size:12pt;margin-top:.12in;max-width:6.2in">Balloon garlands, arches, ceilings and sculpture for weddings and celebrations on the central coast. We work to your rules, and we'd like to be someone you can recommend without a second thought.</p>
  <table style="margin-top:.3in;font-size:10.5pt">
    <tr><th style="width:1.9in">Insurance</th><td>General liability cover. A certificate naming your venue as additional insured, sent ahead of every event.</td></tr>
    <tr><th>Your rules first</th><td>We send you the design for approval when you ask for it. No confetti, glitter or loose fragments. Nothing is ever released, indoors or out.</td></tr>
    <tr><th>Freestanding</th><td>Pieces stand on weighted frames. Nothing is taped, nailed or tied to walls, beams or trees without your OK.</td></tr>
    <tr><th>Load-in</th><td>We arrive at the time you set, work in the space you give us, and finish an hour before guests.</td></tr>
    <tr><th>Teardown</th><td>By your cut-off, every time. If the event runs to the end, we collect at the time you name, that night or the next morning.</td></tr>
    <tr><th>The sweep</th><td>Every balloon, clip and weight comes out. We sweep for fragments and leave the room as we found it.</td></tr>
    <tr><th>Latex</th><td>Our balloons are natural latex. We ask every client about allergies and can design latex-free.</td></tr>
    <tr><th>Weather</th><td>Outdoor pieces are air-filled, weighted and tied down. Above our wind limit, they move to the cover you name.</td></tr>
  </table>
  <div style="margin-top:auto;display:grid;grid-template-columns:1fr auto;gap:.35in;align-items:end">
    <div><p style="font-size:11pt"><strong>How does a decor vendor get onto your recommended list?</strong> We'd love to know, and to show you our work.</p><p style="margin-top:6pt">${PHONE} · ${EMAIL} · ${WEB}</p></div>
    <div style="width:2.2in">${garland(300, 110, 5)}</div>
  </div>
</div>`,
  },
];

const out = join(here, 'out');
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const p of PIECES) {
  const page = await browser.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}@page{size:${p.w} ${p.h};margin:0}</style></head><body>${p.html}</body></html>`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: join(out, p.file + '.pdf'), width: p.w, height: p.h, printBackground: true, preferCSSPageSize: true });
  await page.locator('.page').first().screenshot({ path: join(out, p.file + '.png') });
  console.log(`${p.file}.pdf  ${p.note}`);
  await page.close();
}
await browser.close();

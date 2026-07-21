# Review Before Launch

Things on this site that an automated build could not verify. Each one is a
claim a guest might act on, so each needs a human answer before the site is
public.

---

## 1. Photography

90 images are in `public/images/`, catalogued in
[`public/images/manifest.json`](public/images/manifest.json) with source,
licence and photographer.

| Category | Count | Status |
| --- | --- | --- |
| `"depicts": "region"` | 48 | Real photographs of Kinnaur, the Baspa valley, Chitkul and Sangla. Honest to publish. |
| `"depicts": "property"` | 42 | **Licensed stock standing in for your rooms, café, food and guests.** |

The 42 property images are the ones that matter. A guest choosing a room from
a photograph of a different hotel's room is the kind of thing that produces a
bad arrival and a refund request.

**To replace one:** drop your photo over the same filename in
`public/images/` (e.g. `about.jpg`), then run
`./scripts/optimise-images.sh`. Nothing else changes — alt text, aspect
ratios and layout all stay as they are.

To list them:

```bash
node -e "const m=require('./public/images/manifest.json');\
console.log(Object.entries(m).filter(([,v])=>v.depicts==='property').map(([k])=>k).join('\n'))"
```

Also worth a look: several images were picked by keyword search and are
thematically right but contextually generic. The café hero in particular went
through four candidates and is still restaurant stock rather than a Himalayan
café. Give the set a scroll-through.

### Attribution is mandatory

Wikimedia images are CC BY-SA / CC BY. Those licences **require** crediting the
photographer. The `/credits` page does this automatically from the manifest and
is linked in the footer. **Do not remove that link** — it is what keeps the
image use compliant.

---

## 2. Testimonials

The four guest reviews previously on the home page were invented and attributed
to named people. They have been removed.

`testimonials.items` in `src/lib/content/home.ts` is now an empty array and the
section hides itself. Paste in genuine reviews (Google, Booking.com, MakeMyTrip,
or with the guest's written permission) and it reappears.

---

## 3. Himalayan Taskars partnership

The home page carries a section titled **"Adventure Experiences Powered by
Himalayan Taskars"**, linking
[@himalayantaskars7](https://www.instagram.com/himalayantaskars7/), and
describes them as running certified guided activities with local guides.

This is a public claim about another business. Confirm:

- [ ] They have agreed to appear on the site
- [ ] The description of what they run is accurate to your arrangement
- [ ] They are happy with the wording and the Instagram link

Content lives in `src/lib/content/adventures.ts`.

---

## 4. Activity details

The ten adventure activities carry difficulty, duration and season notes
(e.g. "Guided · All levels · Apr–Oct"). These describe what such activities
generally involve in the Baspa valley — they are **not** confirmed against what
you actually run. Guests will read them as commitments.

- [ ] Correct every `meta` line in `src/lib/content/adventures.ts`
- [ ] Add pricing once confirmed

---

## 5. The three new properties

No information about Sangla, Tapri or Bari existed anywhere in the codebase.
The pages were written from public research about the **locations**, not the
properties.

**Grounded in sources:**

- **Sangla** — 2,621 m, right bank of the Baspa, 17 km from Karcham, Kamru fort above the village.
- **Tapri** — Nichar tehsil, ~2,000 m, on the Sutlej and the old Hindustan–Tibet road (NH-5).
- **Bari** — confirmed only as a panchayat name in Kalpa block, Kinnaur. Public sources carry almost nothing else, so its copy stays general.

**Not known, and deliberately absent rather than guessed** — every property page
needs these before it is published:

| | Sangla | Tapri | Bari |
| --- | --- | --- | --- |
| Exact address | ❓ | ❓ | ❓ |
| Room count and types | ❓ | ❓ | ❓ |
| Tariffs and season dates | ❓ | ❓ | ❓ |
| Currently open for bookings? | ❓ | ❓ | ❓ |
| Amenities offered | ❓ | ❓ | ❓ |

**Bari additionally needs:** confirmation that "Bari" refers to the Kalpa-block
panchayat and not somewhere else entirely. If it is a different place, the
entire page needs rewriting.

Structured data (`LodgingBusiness` schema) on these pages deliberately omits
address, price and room count. Publishing guessed values there would feed wrong
facts directly to search engines, which is much harder to walk back than wrong
text on a page.

Content lives in `src/lib/content/properties.ts` — each entry has a
`needsConfirmation` array listing exactly what is missing.

---

## 6. Site configuration

Still carrying placeholder values in `src/lib/site.ts`:

- [ ] `url` — currently `https://thetribeinn.com`. Update after deploy; it is used for canonical URLs, sitemap and schema.
- [ ] `location.mapEmbedUrl` — empty. Paste a Google Maps embed URL.
- [ ] `location.coordinates` — approximate. Replace with exact coordinates.
- [ ] `location.fullAddress` — confirm the postal address and pincode.
- [ ] `contact.phones` — three numbers listed; confirm which is primary for bookings.

---

## 7. Dependencies

Next.js was upgraded 14.2.7 → 14.2.35, closing a critical cache-poisoning
advisory and the CVE-2025-29927 middleware authorization bypass.

Eight advisories remain. Six are lint-only tooling that never reaches
production. The rest are fixed only in Next 15+ and require middleware,
Server Actions, i18n, CSP nonces or `beforeInteractive` to exploit — none of
which this site uses. A Next 15 upgrade is worth scheduling, but it is not
urgent.

---

## Running the project

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npx next lint
```

Node v24.18.0 is installed at `~/.local/node-v24.18.0-darwin-arm64` and added
to `PATH` via `~/.zshenv`.

**Do not run `npm run build` while `npm run dev` is running** — they share
`.next/` and the build will corrupt the dev server's webpack runtime. If the
dev server starts throwing `__webpack_modules__[moduleId] is not a function`,
stop it, `rm -rf .next`, and restart.

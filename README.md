# The Tribe Inn

A premium boutique-hospitality website for **The Tribe Inn** — a mountain retreat
in **Rakchham (Raksham), Sangla Valley, Kinnaur, Himachal Pradesh, India**.

Designed to feel like the sites of Aman, Six Senses, The Postcard Hotels and
Habitas: minimal, immersive, editorial, and built to make a visitor want to book.

## ✦ Tech stack

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Tailwind CSS** (custom design tokens)
- **Framer Motion** (subtle scroll reveals + hero motion)
- **Lucide** icons
- SEO: metadata API, OpenGraph/Twitter cards, `Resort` schema, sitemap & robots
- Fully responsive · accessible (skip link, focus rings, reduced-motion, ARIA)

## ✦ Pages

| Route | Page |
| --- | --- |
| `/` | Home — hero, about, why-us, expeditions slider, gallery, testimonials, location, booking CTA |
| `/cafe` | The Café (Osiya Café) — story + full menu |
| `/expeditions` | Experiences hub |
| `/expeditions/stargazing` | Stargazing Expedition |
| `/expeditions/yoga-retreat` | Yoga Retreat |
| `/expeditions/adventure` | Adventure Expedition |
| `/contact` | Contact & booking enquiry |
| `/privacy-policy`, `/terms` | Legal |

## ✦ Getting started

```bash
pnpm install       # or: npm install / yarn
pnpm dev           # http://localhost:3000
pnpm build && pnpm start
```

> Requires Node 18.18+ (Node 20 LTS recommended).

## ✦ Content is centralised (CMS-ready)

All editable text, contact info and media descriptors live in:

- `src/lib/site.ts` — brand, contact numbers, socials, nav
- `src/lib/content/home.ts` — home sections
- `src/lib/content/cafe.ts` — café copy + menu
- `src/lib/content/expeditions.ts` — all expeditions

This structure maps cleanly onto Sanity / Contentful / Strapi / WordPress later.

## ✦ Images are intentionally blank

Per the brief, every photo area renders as an elegant labelled **placeholder**.
To publish real photography, add a `src` to any media descriptor — see
[`assets/images/README.md`](assets/images/README.md). Search the codebase for
`Replace with original property image`.

## ✦ Things to fill in before launch

Search for `[PLACEHOLDER]` in `src/lib/site.ts`:

- Production domain (`siteConfig.url`)
- Exact postal address, pincode & map coordinates
- Google Maps embed URL (`location.mapEmbedUrl`) — the map falls back to a
  branded placeholder until then
- Legal page "Last updated" dates

## ✦ Deploy to Vercel

1. Push this repo to GitHub (see the one-time commands your developer provided).
2. On [vercel.com/new](https://vercel.com/new) → **Import** the repo.
3. Framework preset **Next.js** is auto-detected — no config needed.
4. Deploy. Then set `siteConfig.url` to your Vercel/production domain and redeploy.

---

© The Tribe Inn. Built with care for the mountains.

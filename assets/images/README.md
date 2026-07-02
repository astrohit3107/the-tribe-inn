# Original Property Imagery

All photography on the live site is currently rendered as **elegant blank
placeholders** (see `src/components/ui/Media.tsx`). Drop your original,
optimised images here and wire them up when ready.

## Suggested naming

Use lowercase, hyphenated, descriptive names, e.g.:

```
hero-valley-dusk.jpg
about-room-interior.jpg
cafe-hero-breakfast.jpg
cafe-fireplace-evening.jpg
menu-breakfast.jpg
gallery-01-valley.jpg
gallery-02-room.jpg
stargazing-milkyway.jpg
yoga-sunrise-terrace.jpg
adventure-high-meadow.jpg
```

## How to publish a real image

1. Add the file to `/public/images/` (Next.js serves `/public` at the site root).
2. In the relevant content file under `src/lib/content/*` (or `src/lib/*`), set
   the media descriptor's `src`, e.g.:

   ```ts
   media: {
     id: "hero",
     alt: "The Tribe Inn at dusk with the Kinner Kailash range behind Rakchham",
     src: "/images/hero-valley-dusk.jpg", // ← add this line
     tone: "night",
     label: "Hero — valley at blue hour",
   }
   ```

3. `components/ui/Media.tsx` automatically renders an optimised `next/image`
   whenever a `src` is present — no layout changes needed.

> Every placeholder in the codebase is marked with a
> `// Replace with original property image` comment for easy searching.

## Recommended sizes

| Use            | Aspect | Min width |
| -------------- | ------ | --------- |
| Hero / banners | 16:9   | 2400px    |
| About / menu   | 4:5    | 1400px    |
| Cards          | 3:4    | 1200px    |
| Gallery        | mixed  | 1000px    |

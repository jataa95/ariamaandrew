## Images

Never use the Vercel image optimiser. Use plain `<img>` (see `src/components/Picture.tsx`), never `next/image`; keep `images.unoptimized: true` in `next.config.ts` as a backstop. Resize and compress images (WebP) before adding them.

## Content

Titles, sizes and quotes in `src/works.ts` come from the artist's own captions. Do not invent works, prices, availability, biography or quotes.

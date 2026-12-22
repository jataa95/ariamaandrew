# Okeoghene Ariama

Portfolio site for the painter Okeoghene Ariama. Built with Next.js.

```bash
npm install
npm run dev
```

## Adding a painting

1. Put WebP files in `public/works/`: `slug.webp` (the full painting, cropped to its edges), `slug-2.webp`, `slug-3.webp`… (other views) and `slug-face.webp` (480 × 600 crop of the face).
2. Add an entry to `src/works.ts`. The order there is the order on the site. `glow` is the light the painting throws on the wall; take it from the painting's own ground. `ground` is a deeper version for the opening screen; white text sits on it. `focus` (optional) shifts the crop there.

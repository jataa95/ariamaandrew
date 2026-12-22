# Okeoghene Ariama

Portfolio site for the painter Okeoghene Ariama. Built with Next.js.

```bash
npm install
npm run dev
```

## Adding a painting

1. Put WebP files in `public/works/`: `slug.webp` (the full painting, cropped to its edges), `slug-2.webp`, `slug-3.webp`… (other views) and `slug-face.webp` (480 × 600 crop of the face).
2. Add an entry to `src/works.ts`. The order there is the order on the wall. `wall` is the colour the room turns when the painting is in view; take it from the painting's own ground.

# melekson.com

## Photos

Web renditions live in `public/photos/` as `{id}-{long}.avif`, `.webp`, and `.jpg`. Captions are in `src/data/photos.js`. Pixel sizes for `srcset` are in `src/data/photo-dimensions.json`. Originals are not in this repo. Long edge is capped at 2400px, and files under 1600px are used only at thumbnail size.

```bash
node scripts/optimize-photos.mjs
```

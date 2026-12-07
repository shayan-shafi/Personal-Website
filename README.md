# shayanshafi.com

Next.js 14 (app router) + Tailwind + three.js + framer-motion. The hero is my
life drawn as a xyra brain: xyra.dev's 3D world and file panel, pointed at
`src/content/world.ts`.

- `src/content/world.ts`: every area, shelf and board in the hero (edit copy here)
- `src/content/photos.ts`: every photo, its size, and its drawn labels (`notes`)
- `src/lib/xyra.ts`: live numbers + shipping log from `xyra.dev/api/public/*`,
  cached for an hour (`revalidate = 3600`); if xyra.dev is down those parts hide

```
npm install
npm run dev     # XYRA_PUBLIC_API=http://localhost:3000/api/public to point at a local xyra.dev
npm run build
```

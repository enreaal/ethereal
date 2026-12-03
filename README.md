# Ethereal

Ethereal is an Astro catalogue of website templates for invitations, celebrations, and travel. It includes twelve working demos and builds to static files in `dist/`.

## Run locally

Use Bun 1.4.5 and Node.js 22.23.4 or later.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:4321](http://localhost:4321).

## Add a template

Add a record with a unique slug in `src/data/templates.ts` and pick an invitation, letter, or album layout. Put any new photos in `public/templates/photos/` and record their credits in the template data. Open the generated demo, capture its hero at 1100 × 690, and save it as a WebP under `public/templates/previews/`.

## Verify and build

The **AR Cards** page at `/ar-cards/` includes a printable birthday card and a camera-free greeting.
Print from the deployed HTTPS URL so the card's QR code opens on another phone. The camera scanner
uses MindAR and A-Frame. If you change the balloon photo, recompile it with MindAR 1.2.5 and replace
`public/ar-cards/birthday.mind` so the printed photo and scanner still match.

```sh
bun run check
bun run build
bunx playwright install chromium
bun run test:e2e
```

Set `PLAYWRIGHT_CHANNEL=msedge` to run the tests with an existing Microsoft Edge installation. The tests serve the production build automatically.

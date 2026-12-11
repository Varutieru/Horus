# HORUS landing page

Next.js 16 (App Router, Cache Components) + Tailwind 4 landing page for HORUS, "Don't guess. Detect."

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Structure

- `app/page.tsx`: page sections (hero, statement, features, problem, fight fire with fire, workflow, different, start, footer)
- `app/components/Hero.tsx`: wordmark wipe-in, flare and X intro, and the "eye" that follows the pointer (drifts on its own on touch)
- `app/components/ScanPanel.tsx`, `ForumPanel.tsx`: the two feature panels (real-time scan + report, community forum + vote). Both use sample data
- `app/components/Workflow.tsx`: scroll-driven 8-step walkthrough
- `public/brand/`: `ACCENT_LOGO.png` (wordmark + glow, hero), `HORUS.png` (X star), `horus-wordmark.svg` and `horus-mark.svg` (vector traces for footer, nav and slides)

## Design tokens

Defined at the top of `app/globals.css`.

- Background gradient: `#0a0a0a` → `#536878` → `#e5e4e2`
- Accent gradient: `#FF6339` → `#FF4411`
- `--ember-ink` (`#b32d05`) is a deeper orange used for small text on light surfaces so it meets contrast
- Body: Helvetica (falls back to Arial). Display: Centers George

## Fonts

Centers George is a licensed font and is not committed. Put the file at `public/fonts/CentersGeorge.otf` and it is picked up by the `@font-face` in `globals.css`. Until then the display text (the verdict in the forum panel) falls back to a system serif.

## Replace the demo data

The scan and forum panels read their sample data from constants at the top of `ScanPanel.tsx` and `ForumPanel.tsx`. The CTA buttons in `StartCtas.tsx` only show a note until real store and extension links exist.

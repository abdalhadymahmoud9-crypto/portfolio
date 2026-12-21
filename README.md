# portfolio

Abdalhady Mahmoud's portfolio — **Next.js (App Router) + TypeScript**.

- `/` — Arabic (RTL), `/en` — English (LTR). Each route is server-rendered with its own
  metadata, `hreflang` alternates, canonical URL and JSON-LD (`Person`, `WebSite`, `ProfilePage`).
- `app/` — routes, metadata, sitemap and robots. `components/` — sections and interactive
  pieces (nav, certificates carousel, contact form, chess). `lib/` — bilingual helper,
  site config, certificate and structured data.
- `public/` — images, brand wordmarks, certificate scans, the chess rules engine and the
  Stockfish worker (loaded only when the play section is reached).
- Styling is the original design system in `app/globals.css`, with self-hosted fonts
  (Space Grotesk + Noto Kufi Arabic) through `next/font`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

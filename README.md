# Balodec

Landing Page von Balodec - Next.js (App Router), TypeScript, Tailwind CSS v4.

## Entwicklung

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Seiten

| Deutsch (balodec.de) | Englisch (balodec.com) |
| --- | --- |
| `/` | `/` |
| `/projekte` | `/projects` |
| `/about` | `/about` |
| `/impressum` | `/imprint` |
| `/datenschutz` | `/privacy` |

Lokal: `http://localhost:3000` (Deutsch), `http://en.localhost:3000` (Englisch).

## Deployment

Jeder Push auf `main` wird automatisch über Vercel deployt.
Domains: balodec.de (Deutsch) und balodec.com (Englisch), beide im selben Vercel-Projekt.

Aufbau und Erweiterung: siehe [ARCHITECTURE.md](./ARCHITECTURE.md).

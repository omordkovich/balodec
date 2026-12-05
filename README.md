# Balodec

Landing Page von Balodec – Next.js (App Router), TypeScript, Tailwind CSS v4.

## Entwicklung

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Seiten

- `/` – Logo mit Slogan in der Szene
- `/about` – Über uns
- `/impressum` – Anbieterkennzeichnung (§ 5 DDG)
- `/datenschutz` – Datenschutzerklärung

## Deployment

Jeder Push auf `main` wird automatisch über Vercel deployt.
Optional: `NEXT_PUBLIC_SITE_URL` setzen, sobald eine eigene Domain verbunden ist.

Aufbau und Erweiterung: siehe [ARCHITECTURE.md](./ARCHITECTURE.md).

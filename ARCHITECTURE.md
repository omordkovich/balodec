# Architektur

Balodec ist als **Schichtenarchitektur** aufgebaut. Heute ist die Seite rein informativ,
aber neue Funktionen (Kontaktformular, Login, CMS, API …) lassen sich ergänzen,
ohne bestehende Seiten umzubauen.

```
src/
├── proxy.ts         Domain → Sprache (balodec.de → de, balodec.com → en), übersetzte Pfade
├── app/             Präsentation – Next.js-Routen (Seiten unter app/[locale]/), Metadaten
├── ui/              Präsentation – wiederverwendbare Komponenten (Logo, Szene, Footer …)
├── application/     Use Cases + Composition Root (container.ts) – nur serverseitig
├── domain/          Typen, Regeln und Ports (Interfaces) – frameworkfrei
└── infrastructure/  Implementierungen der Ports (heute: statische Inhalte)
```

## Abhängigkeitsregeln

Abhängigkeiten zeigen immer nach innen zur Domain:

| Schicht          | darf importieren                          |
| ---------------- | ----------------------------------------- |
| `app`            | `ui`, `application`, `domain`             |
| `ui`             | `domain`                                  |
| `application`    | `domain`, `infrastructure` (nur `container.ts`) |
| `infrastructure` | `domain`                                  |
| `domain`         | –                                         |

Die Regeln werden per ESLint (`no-restricted-imports` in `eslint.config.mjs`) erzwungen.

## Eine neue Funktion hinzufügen (Beispiel: Kontaktformular)

1. **domain/** – Typ `ContactRequest` und Port `ContactMailer` definieren.
2. **infrastructure/** – Implementierung, z. B. `resend-mailer.ts`.
3. **application/** – Use Case `sendContactRequest()` + Port im `container.ts` verdrahten.
4. **app/** – Route `/kontakt` mit Server Action, die nur den Use Case aufruft.
5. **ui/** – Formular-Komponente.

## Inhalte ändern

- Slogan, Beschreibung, Footer-Links, „Über uns“-Text: `src/infrastructure/content/site-content.ts`
- Impressumsdaten: `src/infrastructure/content/provider-info.ts`
- Logo: Original-SVGs in `design/`. `src/ui/brand/brand-paths.ts` und `src/app/icon.svg` werden daraus erzeugt.

## SEO und KI-Sichtbarkeit

- Seitenregister (Titel, Beschreibung, Pfad, Sitemap-Priorität): `PAGES` in `src/infrastructure/content/site-content.ts`.
  Daraus entstehen Metadaten (`src/app/_seo/page-metadata.ts`), `sitemap.xml` und `llms.txt`.
- Strukturierte Daten (schema.org JSON-LD: Organization, Person, WebSite, WebApplication, Breadcrumbs):
  `src/application/structured-data.ts`, gerendert über `src/ui/seo/JsonLd.tsx`.
- `robots.txt` erlaubt Suchmaschinen und KI-Crawlern ausdrücklich den Zugriff (`src/app/robots.ts`).
- `/llms.txt` fasst die Website für KI-Assistenten zusammen (`src/app/llms.txt/route.ts`).
- Generierte Bilder: `/opengraph-image` (Linkvorschau), `/apple-icon`, `/logo.png` (Logo für JSON-LD).

Neue Seite anlegen: `PageKey` in `src/domain/site.ts` erweitern, Eintrag je Sprache in `PAGES`,
Ordner `src/app/[locale]/(content)/<key>/` mit `pageMetadata(locale, "<key>")` und `<ContentShell>` anlegen.

## Mehrsprachigkeit (DE/EN)

- Eine Domain pro Sprache: **balodec.de** = Deutsch, **balodec.com** = Englisch – ein Vercel-Projekt.
- `src/proxy.ts` liest den Host und schreibt öffentliche Pfade auf interne Routen um:
  `balodec.com/imprint` → `app/[locale]/(content)/impressum` mit `locale = "en"`.
  Pfade der anderen Sprache werden umgeleitet (`balodec.com/impressum` → `/imprint`).
- Öffentliche Pfade, Titel und Footer-Beschriftungen pro Sprache: `PAGES` in
  `src/infrastructure/content/site-content.ts`. Routing-Logik: `src/application/routing.ts`.
- Jede Seite setzt Canonical und hreflang (de-DE, en-US, x-default) auf die jeweils andere Domain.
  `robots.txt`, `sitemap.xml` und `llms.txt` liefern je Domain die passende Sprache.
- Lokal: `http://localhost:3000` zeigt Deutsch, `http://en.localhost:3000` Englisch.
  Auf Vorschau-Domains (z. B. `*.vercel.app`) sind `/de/...` und `/en/...` direkt aufrufbar.
- Domains per Umgebungsvariable überschreibbar: `NEXT_PUBLIC_SITE_URL_DE`, `NEXT_PUBLIC_SITE_URL_EN`.
- Oberflächentexte (Footer, 404): `src/ui/i18n/ui-messages.ts`; Rechtstexte: `src/ui/legal/`.

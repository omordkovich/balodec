# Architektur

Balodec ist als **Schichtenarchitektur** aufgebaut. Heute ist die Seite rein informativ,
aber neue Funktionen (Kontaktformular, Login, CMS, API …) lassen sich ergänzen,
ohne bestehende Seiten umzubauen.

```
src/
├── app/             Präsentation – Next.js-Routen, Layouts, Metadaten, Favicon (icon.svg)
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

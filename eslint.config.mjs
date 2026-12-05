import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Schichtenregeln (siehe ARCHITECTURE.md): Abhängigkeiten zeigen nur nach innen.
//   app → ui, application, domain
//   ui → domain
//   application → domain, infrastructure (nur im Composition Root)
//   infrastructure → domain
//   domain → nichts
const layer = (files, forbidden, message) => ({
  files,
  rules: {
    "no-restricted-imports": [
      "error",
      { patterns: [{ group: forbidden.map((l) => `@/${l}/*`), message }] },
    ],
  },
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  layer(
    ["src/domain/**"],
    ["app", "ui", "application", "infrastructure"],
    "domain darf von keiner anderen Schicht abhängen.",
  ),
  layer(
    ["src/infrastructure/**"],
    ["app", "ui", "application"],
    "infrastructure implementiert nur Ports aus domain.",
  ),
  layer(["src/ui/**"], ["app", "application", "infrastructure"], "ui bekommt Daten per Props."),
  layer(
    ["src/app/**"],
    ["infrastructure"],
    "app greift über application auf Daten zu, nie direkt auf infrastructure.",
  ),
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;

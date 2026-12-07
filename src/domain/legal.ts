// Domain-Schicht: reine Typen und Regeln, keine Abhängigkeiten zu Next.js,
// React oder Datenquellen.

import type { Localized } from "./i18n";

/** Anbieterkennzeichnung nach § 5 DDG. */
export type ProviderInfo = {
  /** Voller Vor- und Nachname des Inhabers (Einzelunternehmen). */
  ownerName: string;
  /** Geschäftsbezeichnung ohne Rechtsformzusatz. */
  businessName: string;
  street: string;
  postalCode: string;
  city: string;
  /** ISO-3166-Ländercode, z. B. "DE". */
  countryCode: string;
  countryName: Localized<string>;
  email: string;
  /** USt-IdNr. nach § 27a UStG - nur wenn vorhanden. */
  vatId: string | null;
  /** Wirtschafts-IdNr. nach § 139c AO - nur wenn vorhanden. */
  businessId: string | null;
};

/** Port: woher die Anbieterdaten kommen, entscheidet die Infrastruktur. */
export interface ProviderInfoSource {
  getProviderInfo(): ProviderInfo;
}

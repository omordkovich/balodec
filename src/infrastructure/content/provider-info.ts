import type { ProviderInfo, ProviderInfoSource } from "@/domain/legal";

// Statische Quelle für die Anbieterangaben. Eine ladungsfähige Anschrift
// (kein Postfach) ist Pflicht (§ 5 DDG). Später austauschbar, z. B. gegen
// ein CMS oder eine Datenbank, ohne dass sich die Seiten ändern.
const PROVIDER_INFO: ProviderInfo = {
  ownerName: "Oleg Mordkovich",
  businessName: "BALODEC",
  street: "Am Mutzbach 24",
  postalCodeAndCity: "51069 Köln",
  country: "Deutschland",
  email: "info@gastzilla.de",
  vatId: null,
  businessId: null,
};

export const staticProviderInfoSource: ProviderInfoSource = {
  getProviderInfo: () => PROVIDER_INFO,
};

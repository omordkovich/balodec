import type { ProviderInfo, ProviderInfoSource } from "@/domain/legal";

// Statische Quelle für die Anbieterangaben. Eine ladungsfähige Anschrift
// (kein Postfach) ist Pflicht (§ 5 DDG). Später austauschbar, z. B. gegen
// ein CMS oder eine Datenbank, ohne dass sich die Seiten ändern.
const PROVIDER_INFO: ProviderInfo = {
  ownerName: "Oleg Mordkovich",
  businessName: "BALODEC",
  street: "Am Mutzbach 24",
  postalCode: "51069",
  city: "Köln",
  countryCode: "DE",
  countryName: { de: "Deutschland", en: "Germany" },
  email: "o.mordkovich@balodec.com",
  vatId: null,
  businessId: "DE434983435-00001",
};

export const staticProviderInfoSource: ProviderInfoSource = {
  getProviderInfo: () => PROVIDER_INFO,
};

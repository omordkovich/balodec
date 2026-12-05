import type { Metadata } from "next";
import { getStructuredData } from "@/application/structured-data";
import { getProviderInfo } from "@/application/site";
import { ContentPage } from "@/ui/layout/ContentPage";
import { JsonLd } from "@/ui/seo/JsonLd";
import { pageMetadata } from "../../_seo/page-metadata";

export const metadata: Metadata = pageMetadata("impressum");

export default function ImpressumPage() {
  const p = getProviderInfo();

  return (
    <ContentPage title="Impressum">
      <JsonLd data={getStructuredData("impressum")} />
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <address className="not-italic">
          {p.ownerName}
          <br />
          {p.businessName}
          <br />
          {p.street}
          <br />
          {p.postalCodeAndCity}
          <br />
          {p.country}
        </address>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          E-Mail: <a href={`mailto:${p.email}`}>{p.email}</a>
        </p>
      </section>

      {(p.vatId || p.businessId) && (
        <section>
          <h2>Steuerliche Angaben</h2>
          {p.vatId && <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {p.vatId}</p>}
          {p.businessId && <p>Wirtschafts-Identifikationsnummer gemäß § 139c AO: {p.businessId}</p>}
        </section>
      )}

      <section>
        <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
        <p>
          {p.ownerName}, {p.street}, {p.postalCodeAndCity}
        </p>
      </section>

      <section>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
      </section>

      <section>
        <h2>Haftung für Inhalte und Links</h2>
        <p>
          Die Inhalte dieser Seite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
          Vollständigkeit und Aktualität können wir jedoch keine Gewähr übernehmen. Für Inhalte
          externer Links sind ausschließlich deren Betreiber verantwortlich; bei Bekanntwerden von
          Rechtsverletzungen entfernen wir solche Links umgehend.
        </p>
      </section>
    </ContentPage>
  );
}

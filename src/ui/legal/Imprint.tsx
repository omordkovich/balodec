import type { Locale } from "@/domain/i18n";
import type { ProviderInfo } from "@/domain/legal";

type ImprintProps = { locale: Locale; provider: ProviderInfo };

export function Imprint({ locale, provider }: ImprintProps) {
  return locale === "en" ? <ImprintEn p={provider} /> : <ImprintDe p={provider} />;
}

function Address({ p, locale }: { p: ProviderInfo; locale: Locale }) {
  return (
    <address className="not-italic">
      {p.ownerName}
      <br />
      {p.businessName}
      <br />
      {p.street}
      <br />
      {p.postalCode} {p.city}
      <br />
      {p.countryName[locale]}
    </address>
  );
}

function ImprintDe({ p }: { p: ProviderInfo }) {
  return (
    <>
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <Address p={p} locale="de" />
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
          {p.ownerName}, {p.street}, {p.postalCode} {p.city}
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
    </>
  );
}

function ImprintEn({ p }: { p: ProviderInfo }) {
  return (
    <>
      <p>
        This is an English translation of our German Impressum. In case of doubt, the German version
        on balodec.de prevails.
      </p>

      <section>
        <h2>Information pursuant to § 5 DDG (German Digital Services Act)</h2>
        <Address p={p} locale="en" />
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Email: <a href={`mailto:${p.email}`}>{p.email}</a>
        </p>
      </section>

      {(p.vatId || p.businessId) && (
        <section>
          <h2>Tax information</h2>
          {p.vatId && <p>VAT identification number pursuant to § 27a UStG: {p.vatId}</p>}
          {p.businessId && <p>Business identification number pursuant to § 139c AO: {p.businessId}</p>}
        </section>
      )}

      <section>
        <h2>Responsible for content pursuant to § 18 (2) MStV</h2>
        <p>
          {p.ownerName}, {p.street}, {p.postalCode} {p.city}
        </p>
      </section>

      <section>
        <h2>Consumer dispute resolution</h2>
        <p>
          We are neither willing nor obliged to participate in dispute resolution proceedings before
          a consumer arbitration board.
        </p>
      </section>

      <section>
        <h2>Liability for content and links</h2>
        <p>
          The content of this website has been created with great care. However, we cannot
          guarantee that it is correct, complete or up to date. The operators of linked external
          websites are solely responsible for their content; if we become aware of any legal
          violations, we will remove such links immediately.
        </p>
      </section>
    </>
  );
}

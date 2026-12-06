import type { Locale } from "@/domain/i18n";
import type { ProviderInfo } from "@/domain/legal";

type PrivacyProps = { locale: Locale; provider: ProviderInfo };

export function Privacy({ locale, provider }: PrivacyProps) {
  return locale === "en" ? <PrivacyEn p={provider} /> : <PrivacyDe p={provider} />;
}

function PrivacyDe({ p }: { p: ProviderInfo }) {
  return (
    <>
      <p>Stand: Dezember 2026</p>

      <section>
        <h2>1. Verantwortlicher</h2>
        <address className="not-italic">
          {p.ownerName} ({p.businessName})
          <br />
          {p.street}, {p.postalCode} {p.city}, {p.countryName.de}
          <br />
          E-Mail: <a href={`mailto:${p.email}`}>{p.email}</a>
        </address>
      </section>

      <section>
        <h2>2. Grundsätzliches</h2>
        <p>
          Diese Website ist rein informativ. Wir verwenden keine Cookies, kein Tracking, keine
          Analyse-Werkzeuge und keine Inhalte von Drittanbietern. Schriftarten werden von unserem
          eigenen Server ausgeliefert; beim Aufruf der Seite werden keine Daten an Google oder andere
          Dienste übertragen.
        </p>
      </section>

      <section>
        <h2>3. Hosting und Server-Logfiles</h2>
        <p>
          Die Website wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA
          gehostet. Beim Aufruf der Seite verarbeitet Vercel technisch notwendige Daten, die Ihr
          Browser automatisch übermittelt, insbesondere IP-Adresse, Datum und Uhrzeit des Zugriffs,
          aufgerufene Seite, Referrer-URL sowie Browser- und Betriebssysteminformationen.
        </p>
        <p>
          Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes
          Interesse liegt in der sicheren und stabilen Bereitstellung der Website. Die Logdaten werden
          nur so lange gespeichert, wie es für diese Zwecke erforderlich ist.
        </p>
        <p>
          Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO). Vercel ist unter
          dem EU-U.S. Data Privacy Framework zertifiziert; die Übermittlung in die USA stützt sich auf
          den entsprechenden Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO) sowie
          ergänzend auf Standardvertragsklauseln.
        </p>
      </section>

      <section>
        <h2>4. Kontakt per E-Mail</h2>
        <p>
          Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre Angaben ausschließlich zur
          Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO) und löschen sie, sobald sie
          dafür nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten
          entgegenstehen.
        </p>
      </section>

      <section>
        <h2>5. Ihre Rechte</h2>
        <p>Sie haben jederzeit das Recht auf:</p>
        <ul>
          <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung (Art. 17 DSGVO) und Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>
            Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)
          </li>
        </ul>
        <p>
          Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel
          bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen
          (LDI NRW).
        </p>
      </section>
    </>
  );
}

function PrivacyEn({ p }: { p: ProviderInfo }) {
  return (
    <>
      <p>Last updated: December 2026</p>

      <section>
        <h2>1. Controller</h2>
        <address className="not-italic">
          {p.ownerName} ({p.businessName})
          <br />
          {p.street}, {p.postalCode} {p.city}, {p.countryName.en}
          <br />
          Email: <a href={`mailto:${p.email}`}>{p.email}</a>
        </address>
      </section>

      <section>
        <h2>2. General information</h2>
        <p>
          This website is purely informational. We do not use cookies, tracking, analytics tools or
          third-party content. Fonts are served from our own server; no data is sent to Google or
          other services when you visit this website.
        </p>
      </section>

      <section>
        <h2>3. Hosting and server log files</h2>
        <p>
          This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.
          When you visit the website, Vercel processes technically necessary data that your browser
          transmits automatically, in particular your IP address, date and time of access, the page
          requested, the referrer URL and browser and operating system information.
        </p>
        <p>
          The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is the secure and reliable
          operation of the website. Log data is only stored for as long as necessary for these
          purposes.
        </p>
        <p>
          We have concluded a data processing agreement with Vercel (Art. 28 GDPR). Vercel is
          certified under the EU-U.S. Data Privacy Framework; transfers to the USA are based on the
          European Commission&apos;s corresponding adequacy decision (Art. 45 GDPR) and, in
          addition, on standard contractual clauses.
        </p>
      </section>

      <section>
        <h2>4. Contact by email</h2>
        <p>
          If you email us, we process your details solely to handle your enquiry (Art. 6(1)(b) or
          (f) GDPR) and delete them once they are no longer needed for this purpose, unless
          statutory retention obligations apply.
        </p>
      </section>

      <section>
        <h2>5. Your rights</h2>
        <p>You have the right at any time to:</p>
        <ul>
          <li>access the data stored about you (Art. 15 GDPR)</li>
          <li>have inaccurate data corrected (Art. 16 GDPR)</li>
          <li>erasure (Art. 17 GDPR) and restriction of processing (Art. 18 GDPR)</li>
          <li>data portability (Art. 20 GDPR)</li>
          <li>object to processing based on legitimate interests (Art. 21 GDPR)</li>
        </ul>
        <p>
          You also have the right to lodge a complaint with a data protection supervisory authority,
          for example the State Commissioner for Data Protection and Freedom of Information of North
          Rhine-Westphalia (LDI NRW).
        </p>
      </section>
    </>
  );
}

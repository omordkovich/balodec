import type { Metadata } from "next";
import { getStructuredData } from "@/application/structured-data";
import { getProviderInfo } from "@/application/site";
import { ContentPage } from "@/ui/layout/ContentPage";
import { JsonLd } from "@/ui/seo/JsonLd";
import { pageMetadata } from "../../_seo/page-metadata";

export const metadata: Metadata = pageMetadata("datenschutz");

export default function DatenschutzPage() {
  const p = getProviderInfo();

  return (
    <ContentPage title={"Datenschutz­erklärung"}>
      <JsonLd data={getStructuredData("datenschutz")} />
      <p>Stand: Dezember 2026</p>

      <section>
        <h2>1. Verantwortlicher</h2>
        <address className="not-italic">
          {p.ownerName} ({p.businessName})
          <br />
          {p.street}, {p.postalCodeAndCity}, {p.country}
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
    </ContentPage>
  );
}

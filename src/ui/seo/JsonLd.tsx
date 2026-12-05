type JsonLdProps = {
  data: Record<string, unknown>;
};

// Rendert strukturierte Daten als <script type="application/ld+json">.
// "<" wird maskiert, damit Inhalte kein </script> einschleusen können.
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

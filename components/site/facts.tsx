/** Structured data, see lib/facts.ts. */
export function Facts({ about }: { about: object[] }) {
  const text = JSON.stringify({ "@context": "https://schema.org", "@graph": about }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: text }} />;
}

import { indexingEnabled } from './seo';
export default function JsonLd({ data }) {
  if (!indexingEnabled) return null;
  const graph = Array.isArray(data) ? data : [data];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />;
}

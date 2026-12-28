import Link from 'next/link';
import { knowledgeGuides } from '../knowledge-guides';
import { pageMetadata, breadcrumbSchema } from '../seo';
import JsonLd from '../json-ld';
import { Symbol, symbolFor } from '../service-pictures';

export const metadata = pageMetadata('Wissen & Praxis – IT für Unternehmen', 'Praktische Fragen zu Microsoft 365, Datensicherung, E-Mail-Betrug, Netzwerken, IT-Betreuung und künstlicher Intelligenz.', '/wissen');

export default function Wissen() {
  return <>
    <JsonLd data={breadcrumbSchema('Wissen & Praxis', '/wissen')} />
    <section className="offer-page-intro"><div className="wrap"><Link className="back" href="/">← Zur Startseite</Link><h1>Wissen &amp; Praxis</h1><p>IT-Fragen verständlich erklärt: konkrete Antworten und Handlungsschritte für Unternehmen.</p></div></section>
    <section className="band" aria-label="Fachbeiträge"><div className="wrap section knowledge-index">
      {knowledgeGuides.map(g => <article key={g.slug} className="knowledge-card"><Symbol name={symbolFor(g.service)} /><h2><Link href={'/wissen/' + g.slug}>{g.title}</Link></h2><p>{g.summary}</p><Link className="more" href={'/wissen/' + g.slug}>Beitrag lesen →</Link></article>)}
    </div></section>
  </>;
}

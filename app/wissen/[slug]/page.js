import Link from 'next/link';
import { notFound } from 'next/navigation';
import { knowledgeGuides } from '../../knowledge-guides';
import { consultingOffers } from '../../consulting-offers';
import { pageMetadata, nestedBreadcrumbSchema, guideSchema } from '../../seo';
import JsonLd from '../../json-ld';

export const dynamicParams = false;
export function generateStaticParams() { return knowledgeGuides.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
  const {slug} = await params;
  const guide = knowledgeGuides.find(g => g.slug === slug);
  return guide ? pageMetadata(guide.title, guide.summary, '/wissen/' + slug) : {};
}
export default async function GuidePage({params}) {
  const {slug} = await params;
  const g = knowledgeGuides.find(g => g.slug === slug);
  if (!g) notFound();
  const offer = consultingOffers.find(o => o.slug === g.offer);
  return <>
    <JsonLd data={[nestedBreadcrumbSchema('Wissen & Praxis', '/wissen', g.title, '/wissen/' + slug), guideSchema(g)]} />
    <section className="offer-page-intro"><div className="wrap"><Link className="back" href="/wissen">← Wissen &amp; Praxis</Link><h1>{g.title}</h1><p>{g.summary}</p></div></section>
    <div className="wrap offer-layout">
      <nav className="offer-selector" aria-label="Weitere Fachbeiträge">{knowledgeGuides.map(other => <Link key={other.slug} scroll={false} href={'/wissen/' + other.slug} aria-current={other.slug === slug ? 'page' : undefined}><span>{other.title}</span><span aria-hidden="true">→</span></Link>)}</nav>
      <article className="knowledge-article">
        {g.sections.map(([title,text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
        <section className="knowledge-check"><h2>Fragen für Ihr Unternehmen</h2><ul>{g.check.map(item => <li key={item}>{item}</li>)}</ul></section>
        {g.sources.length > 0 && <section><h2>Weiterführende Informationen</h2><ul>{g.sources.map(([label,url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul></section>}
        <p className="note">Herausgeber: CAMALEO. Die konkreten Maßnahmen richten sich nach Ihrem Unternehmensbedarf.</p>
        <div className="offer-actions"><Link className="button" href={'/' + g.service}>Passende Leistung →</Link>{offer && <Link className="more" href={'/beratungsangebote/' + offer.slug}>{offer.name} →</Link>}</div>
      </article>
    </div>
  </>;
}

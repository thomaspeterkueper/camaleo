import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '../services';
import { areas } from '../areas';
import ServiceWorkflow from '../service-workflow';
import ServiceDiagram from '../service-diagram';
import PracticeExamples from '../practice-examples';
import { RelatedOffers } from '../offer-links';

const entries = [...areas, ...services];
export const dynamicParams = false;
export function generateStaticParams() { return entries.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
  const {slug} = await params;
  const entry = entries.find(s => s.slug === slug);
  return entry ? {title: entry.name, description: entry.intro} : {};
}
export default async function ServicePage({params}) {
  const {slug} = await params;
  const area = areas.find(a => a.slug === slug);
  const s = entries.find(a => a.slug === slug);
  if (!s) notFound();
  const related = area ? services.filter(p => area.products.includes(p.slug)) : areas.filter(a => a.products.includes(s.slug));
  return <>
    <section className="hero detail-hero"><div className="wrap"><Link className="back" href={area ? '/#leistungen' : '/#technologien'}>← {area ? 'Alle Leistungen' : 'Alle Technologien'}</Link><p className="eyebrow">{area ? 'Leistungsbereich' : 'Technologie'}</p><h1>{s.name}</h1><h2>{s.headline}</h2><p className="lead">{s.intro}</p><Link className="button" href="/#kontakt">Beratung anfragen →</Link></div></section>
    <ServiceDiagram entry={s} />
    {area && <ServiceWorkflow area={area} />}
    <section className="wrap section"><h2>{area ? 'Unsere Schwerpunkte' : 'Unsere Beratungsthemen'}</h2><div className="topics">{s.topics.map(topic => {
      const [title, description] = typeof topic === 'string' ? [topic, null] : topic;
      return <article key={title}><h3>{title}</h3>{description && <p>{description}</p>}</article>;
    })}</div>{area && s.sources?.length > 0 && <div className="note"><strong>Weiterführende Herstellerinformationen</strong><ul>{s.sources.map(source => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul></div>}{!area && s.businessBenefit && <article className="section"><h2>Was bedeutet das für Ihr Unternehmen?</h2><p className="lead">{s.businessBenefit}</p></article>}{!area && s.additionalSources?.length > 0 && <div className="note"><strong>Weitere Produktinformationen</strong><ul>{s.additionalSources.map(source => <li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul></div>}{!area && <p className="note">Funktionen und Lizenzumfang hängen vom gewählten Tarif und der Konfiguration ab. <a href={s.source}>Produktinformationen des Herstellers</a> (Stand: 15.12.2026).</p>}</section>
    <PracticeExamples slug={slug} />
    <RelatedOffers slug={slug} />
    {related.length > 0 && <section className="band"><div className="wrap section"><h2>{area ? 'Passende Technologien' : 'Zugehörige Leistungen'}</h2><div className="cards">{related.map(other=><Link className="service" key={other.slug} href={'/'+other.slug}><h3>{other.name}</h3><p>{other.headline}</p><span className="more">Mehr erfahren →</span></Link>)}</div></div></section>}
  </>;
}

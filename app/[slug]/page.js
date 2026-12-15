import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services } from '../services';

export const dynamicParams = false;
export function generateStaticParams() { return services.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
  const {slug} = await params;
  const service = services.find(s => s.slug === slug);
  if (!service) return {};
  return {title: service.name, description: service.intro};
}
export default async function ServicePage({params}) {
  const {slug} = await params;
  const s = services.find(s => s.slug === slug);
  if (!s) notFound();
  return <>
    <section className="hero"><div className="wrap"><Link className="back" href="/">← Alle Leistungen</Link><p className="eyebrow">{s.category} / {s.name}</p><h1>{s.headline}</h1><p className="lead">{s.intro}</p><a className="button" href="https://www.camaleo.de/">Beratung anfragen →</a></div></section>
    <section className="wrap section"><h2>Unsere Beratungsthemen</h2><div className="topics">{s.topics.map(([title,description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div><p className="note">Funktionen und Lizenzumfang hängen vom gewählten Tarif und der Konfiguration ab. <a href={s.source}>Produktinformationen des Herstellers</a> (Stand: 15.12.2026).</p></section>
    <section className="band"><div className="wrap section"><h2>Passende Ergänzungen</h2><div className="cards">{services.filter(other=>other.slug!==s.slug).map(other=><Link className="service" key={other.slug} href={'/'+other.slug}><span className="number">{other.category}</span><h3>{other.name}</h3><p>{other.headline}</p><span className="more">Mehr erfahren →</span></Link>)}</div></div></section>
  </>;
}

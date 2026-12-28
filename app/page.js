import Link from 'next/link';
import { services } from './services';
import { areas } from './areas';
import { OffersTeaser } from './offer-links';
import { pageMetadata, siteDescription } from './seo';

export const metadata = pageMetadata('IT-Beratung und IT-Dienstleistungen für Unternehmen', siteDescription, '/');

export default function Home() {
  return <>
    <section className="hero"><div className="wrap hero-grid">
      <div><p className="eyebrow">IT-Beratung und digitale Lösungen für Unternehmen</p>
        <h1>Menschen. Medien. Computer.</h1>
        <p className="lead">Von der IT-Strategie über sichere Infrastruktur und laufende Betreuung bis zu individuellen Websites, Software und KI-Beratung: Technologie soll zu den Menschen und Aufgaben Ihres Unternehmens passen.</p>
        <a className="button" href="#leistungen">Leistungen entdecken <span aria-hidden="true">→</span></a>
      </div>
      <div className="signal" aria-hidden="true"><div className="signal-core">IT<span>vernetzt.</span></div><span className="orbit o1">Menschen</span><span className="orbit o2">Medien</span><span className="orbit o3">Computer</span></div>
    </div></section>
    <section id="leistungen" className="wrap section"><p className="eyebrow">Unser Leistungsangebot</p><h2>IT aus einer Hand denken.</h2>
      <div className="cards area-cards">{areas.map(a => <Link className={`service decision-card claim-${a.claim}`} key={a.slug} href={'/' + a.slug}><h3 className="card-question">{a.question}</h3><p className="card-title">{a.name}</p><p className="card-copy">{a.cardText}</p><div className="card-bottom">{a.chip && <span className="tech-chip">{a.chip}</span>}<span className="more">Mehr erfahren →</span></div></Link>)}</div>
    </section>
    <OffersTeaser />
    <section id="technologien" className="band"><div className="wrap section"><p className="eyebrow">Technologien im Einsatz</p><h2>Werkzeuge für passende Lösungen.</h2><p className="lead">Die Anforderungen bestimmen die Technologie – nicht umgekehrt.</p><div className="cards technology-cards">{services.map(s => <Link className="service" key={s.slug} href={'/' + s.slug}><span className="number">{s.category}</span><h3>{s.name}</h3><p>{s.headline}</p><span className="more">Produkt kennenlernen →</span></Link>)}</div></div></section>
    <section className="wrap section"><p className="eyebrow">Vom Bedarf zum Betrieb</p><h2>IT sinnvoll weiterentwickeln.</h2><div className="steps">{[['01','Verstehen','Anforderungen, Bestand und Risiken erfassen.'],['02','Planen','Lösungen, Lizenzen und Migration abstimmen.'],['03','Umsetzen','Einrichtung, Dokumentation und Betrieb vorbereiten.']].map(([n,t,d]) => <div key={n}><span className="number">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section className="wrap section"><h2>Wissen &amp; Praxis</h2><p className="lead">Konkrete Antworten auf IT-Fragen zu Datensicherung, Betrugsschutz, Betreuung, Netzwerk und KI.</p><Link className="button" href="/wissen">Zu den Fachbeiträgen →</Link></section>
    <section id="kontakt" className="band"><div className="wrap section"><h2>Was möchten Sie verbessern?</h2><p className="lead">Wir betrachten Ihr Vorhaben im Zusammenhang mit Ihrer bestehenden IT.</p><a className="button" href="https://www.camaleo.de/">Kontakt über die bestehende Website →</a></div></section>
  </>;
}

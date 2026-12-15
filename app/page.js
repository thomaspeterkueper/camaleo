import Link from 'next/link';
import { services } from './services';

export default function Home() {
  return <>
    <section className="hero"><div className="wrap hero-grid">
      <div><p className="eyebrow">IT für kleine und mittlere Unternehmen</p>
        <h1>Technologie, die Ihr Unternehmen weiterbringt.</h1>
        <p className="lead">Sichere Cloud-Lösungen, moderne Arbeitsplätze und zuverlässige Kommunikation. IT-Beratung mit Blick auf Menschen, Prozesse und Technik.</p>
        <a className="button" href="#leistungen">Leistungen entdecken <span aria-hidden="true">→</span></a>
      </div>
      <div className="signal" aria-hidden="true"><div className="signal-core">IT<span>vernetzt.</span></div><span className="orbit o1">Cloud</span><span className="orbit o2">Security</span><span className="orbit o3">Kommunikation</span></div>
    </div></section>
    <section id="leistungen" className="wrap section"><p className="eyebrow">Unsere Schwerpunkte</p><h2>Drei Bereiche. Ein IT-Konzept.</h2>
      <div className="cards">{services.map(s => <Link className="service" key={s.slug} href={'/' + s.slug}><span className="number">{s.number} / {s.category}</span><h3>{s.name}</h3><p>{s.headline}</p><span className="more">Mehr erfahren →</span></Link>)}</div>
    </section>
    <section className="band"><div className="wrap section"><p className="eyebrow">Vom Bedarf zum Betrieb</p><h2>IT sinnvoll weiterentwickeln.</h2><div className="steps">{[['01','Verstehen','Anforderungen, Bestand und Risiken erfassen.'],['02','Planen','Lösungen, Lizenzen und Migration abstimmen.'],['03','Umsetzen','Einrichtung, Dokumentation und Betrieb vorbereiten.']].map(([n,t,d]) => <div key={n}><span className="number">{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></div></section>
    <section className="wrap section"><h2>Was möchten Sie verbessern?</h2><p className="lead">Cloud, Sicherheit und Telefonie sollten zusammenpassen.</p><a className="button" href="https://www.camaleo.de/">Kontakt über die bestehende Website →</a></section>
  </>;
}

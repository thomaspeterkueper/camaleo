import Link from 'next/link';
import './home.css';
import ClaimHexagons from './claim-hexagons';
import ServicePicture, { Symbol } from './service-pictures';
import { services } from './services';
import { areas } from './areas';
import { consultingOffers } from './consulting-offers';
import { knowledgeGuides } from './knowledge-guides';
import { operator } from './legal-data';
import { pageMetadata, siteDescription } from './seo';

export const metadata = pageMetadata('IT-Beratung und IT-Dienstleistungen für Unternehmen', siteDescription, '/');

const groups = [
  { id: 'menschen', claim: 'people', name: 'Menschen', text: 'Schützen, betreuen, beraten.' },
  { id: 'medien', claim: 'media', name: 'Medien', text: 'Zusammenarbeiten, telefonieren, sichtbar sein.' },
  { id: 'computer', claim: 'computer', name: 'Computer', text: 'Sichern, vernetzen, automatisieren.' }
];
const steps = [
  ['Verstehen', 'Wir erfassen Anforderungen, Bestand und Risiken.'],
  ['Planen', 'Wir stimmen Lösungen, Lizenzen und Umstellung mit Ihnen ab.'],
  ['Umsetzen', 'Wir richten ein, dokumentieren und bereiten den Betrieb vor.']
];
const offerSymbols = { 'microsoft-365-sicherheitscheck': 'shield', 'ki-potenzialanalyse': 'ki', 'backup-wiederherstellungscheck': 'drum', 'netzwerk-wlan-analyse': 'router', 'it-strategiecheck': 'steps' };
const toolSymbols = { 'microsoft-365': 'sheet', hornetsecurity: 'shield', placetel: 'phone', ninjaone: 'screen', unifi: 'router' };
const tel = 'tel:' + operator.phone.replace(/\s/g, '');

export default function Home() {
  return <>
    <section className="home-hero"><div className="wrap home-hero-grid">
      <div>
        <h1>IT, die sich Ihnen anpasst.</h1>
        <p className="lead">CAMALEO berät Unternehmen, richtet ihre IT ein und betreut sie im Alltag: von Datensicherung, Netzwerk und Telefon bis zu Website, Software und KI.</p>
        <div className="home-actions"><a className="button with-arrow" href="#kontakt">Kontakt aufnehmen</a><a className="home-link with-arrow" href="#leistungen">Leistungen ansehen</a></div>
      </div>
      <ClaimHexagons />
    </div></section>

    <section id="leistungen" className="home-services"><div className="wrap section">
      <h2>Womit können wir Ihnen helfen?</h2>
      <div className="claim-groups">{groups.map(g => <div className={`claim-group group-${g.claim}`} id={g.id} key={g.id}>
        <header><h3>{g.name}</h3><p>{g.text}</p><span className="swipe-hint" aria-hidden="true">Drei Leistungen – zum Ansehen wischen</span></header>
        <div className="claim-cards">{areas.filter(a => a.claim === g.claim).map(a => <Link className={`service decision-card claim-${a.claim}`} key={a.slug} href={'/' + a.slug}>
          <ServicePicture slug={a.slug} />
          <div className="service-text"><h4>{a.homeQuestion}</h4><p>{a.homeText}</p>
            <span className="service-name with-arrow">{a.name}</span>{a.chip && <span className="service-tool">{a.chip}</span>}</div>
        </Link>)}</div>
      </div>)}</div>
    </div></section>

    <section id="beratungsangebote" className="wrap section">
      <h2>Erst verstehen, dann entscheiden.</h2>
      <ol className="home-steps">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      <div className="home-checks home-checks-box">
        <div><h3>Mit einer Bestandsaufnahme beginnen</h3><p>Fünf abgegrenzte Beratungsangebote, mit denen Sie Risiken und Möglichkeiten einordnen, bevor Sie über größere Projekte entscheiden.</p><Link className="home-link with-arrow" href="/beratungsangebote">Alle Beratungsangebote vergleichen</Link></div>
        <ul className="home-list">{consultingOffers.map(o => <li key={o.slug}><Link href={'/beratungsangebote/' + o.slug}><Symbol name={offerSymbols[o.slug]} /><span className="list-text"><strong>{o.name}</strong><span>{o.intro}</span></span></Link></li>)}</ul>
      </div>
    </section>

    <section id="technologien" className="band"><div className="wrap section">
      <h2>Womit wir arbeiten</h2>
      <p className="lead">Die Anforderungen bestimmen die Technologie – nicht umgekehrt.</p>
      <ul className="home-tools">{services.map(s => <li key={s.slug}><Link href={'/' + s.slug}><Symbol name={toolSymbols[s.slug]} /><strong>{s.name}</strong><span>{s.category}</span></Link></li>)}</ul>
    </div></section>

    <section className="wrap section home-checks">
      <div><h2>Wissen &amp; Praxis</h2><p>Antworten auf Fragen, die vor einer Entscheidung geklärt sein sollten.</p><Link className="home-link with-arrow" href="/wissen">Alle Fachbeiträge ansehen</Link></div>
      <ul className="home-list">{knowledgeGuides.map(g => <li key={g.slug}><Link href={'/wissen/' + g.slug}><span className="list-text"><strong>{g.title}</strong></span></Link></li>)}</ul>
    </section>

    <section id="kontakt" className="home-contact"><div className="wrap section home-contact-grid">
      <div><h2>Was möchten Sie verbessern?</h2><p>Schildern Sie kurz Ihr Vorhaben. Wir betrachten es im Zusammenhang mit Ihrer bestehenden IT.</p></div>
      <address>
        <a className="contact-main" href={tel}><Symbol name="call" />{operator.phone}</a>
        <a className="contact-main" href={'mailto:' + operator.email}><Symbol name="mail" />{operator.email}</a>
        <p><Symbol name="pin" /><span>{operator.owner}, CAMALEO<br />{operator.street}<br />{operator.city}</span></p>
      </address>
    </div></section>
  </>;
}

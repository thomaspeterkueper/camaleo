import Link from 'next/link';
import { consultingOffers } from '../consulting-offers';

export const metadata = {
  title: 'Beratungsangebote',
  description: 'Konkrete Einstiegsangebote für Microsoft 365, KI, Datensicherung, Netzwerke und IT-Strategie.'
};

export default function ConsultingOffersPage() {
  return <>
    <section className="hero detail-hero"><div className="wrap">
      <Link className="back" href="/#beratungsangebote">← Zur Übersicht</Link>
      <h1>Beratungsangebote</h1>
      <p className="lead">Klären Sie zunächst die wichtigsten Fragen, Risiken und Möglichkeiten. Wir stimmen den konkreten Prüfumfang, die erforderlichen Zugänge und die Kosten vor dem Auftrag mit Ihnen ab.</p>
      <nav className="offer-index" aria-label="Zu den Beratungsangeboten">{consultingOffers.map(offer => <a key={offer.slug} href={`#${offer.slug}`}>{offer.name}</a>)}</nav>
    </div></section>
    <section className="wrap section offer-list" aria-label="Beratungsangebote im Detail">
      {consultingOffers.map(offer => <article key={offer.slug} id={offer.slug} className="offer-detail">
        <h2>{offer.name}</h2>
        <p className="offer-intro">{offer.intro}</p>
        <p className="offer-audience"><strong>Für:</strong> {offer.forWhom}</p>
        <div className="offer-content">
          <div><h3>Was wir betrachten</h3><ul>{offer.scope.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>Was Sie erhalten</h3><ul>{offer.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <p className="offer-limits">{offer.limits}</p>
        <div className="offer-actions"><Link className="button" href="/#kontakt" aria-label={`Kontakt zu ${offer.name}`}>Beratung anfragen →</Link><Link href={`/${offer.primary}`} className="more">Zugehörige Leistung kennenlernen →</Link></div>
      </article>)}
    </section>
  </>;
}

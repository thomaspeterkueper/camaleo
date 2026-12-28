import Link from 'next/link';
import { consultingOffers } from '../consulting-offers';

export const metadata = {
  title: 'Beratungsangebote',
  description: 'Konkrete Einstiegsangebote für Microsoft 365, KI, Datensicherung, Netzwerke und IT-Strategie.'
};

export default function ConsultingOffersPage() {
  return <>
    <section className="offer-page-intro"><div className="wrap">
      <Link className="back" href="/#beratungsangebote">← Zur Startseite</Link>
      <h1>Beratungsangebote</h1>
      <p>Wir klären Ihre wichtigsten IT-Fragen und vereinbaren Prüfumfang, Zugänge und Kosten vor dem Auftrag.</p>
    </div></section>
    <div className="wrap offer-layout">
      <nav id="angebotsauswahl" className="offer-selector" aria-label="Beratungsangebot auswählen">
        {consultingOffers.map(offer => (
          <a key={offer.slug} href={`#${offer.slug}`}><span>{offer.name}</span><span aria-hidden="true">→</span></a>
        ))}
      </nav>
      <section className="offer-list" aria-label="Beratungsangebote im Detail">
        {consultingOffers.map(offer => <article key={offer.slug} id={offer.slug} tabIndex={-1} className="offer-detail">
          <h2>{offer.name}</h2>
          <p className="offer-intro">{offer.intro}</p>
          <p className="offer-audience"><strong>Für:</strong> {offer.forWhom}</p>
          <div className="offer-content">
            <div className="offer-scope"><h3>Was wir betrachten</h3><ul>{offer.scope.map(item => <li key={item}>{item}</li>)}</ul></div>
            <div className="offer-outcome"><h3>Was Sie erhalten</h3><ul>{offer.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
          </div>
          <p className="offer-limits">{offer.limits}</p>
          <div className="offer-actions"><Link className="button" href="/#kontakt" aria-label={`Kontakt zu ${offer.name}`}>Beratung anfragen →</Link><Link href={`/${offer.primary}`} className="more">Zugehörige Leistung →</Link></div>
          <a className="offer-return" href="#angebotsauswahl">← Weitere Angebote auswählen</a>
        </article>)}
      </section>
    </div>
  </>;
}

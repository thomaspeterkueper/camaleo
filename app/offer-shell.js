import Link from 'next/link';
import { consultingOffers } from './consulting-offers';

export default function OfferShell({ selected, children }) {
  return <>
    <section className="offer-page-intro"><div className="wrap">
      <Link className="back" href={selected ? '/beratungsangebote' : '/#beratungsangebote'}>← {selected ? 'Alle Beratungsangebote' : 'Zur Startseite'}</Link>
      {selected ? <p className="offer-page-title">Beratungsangebote</p> : <h1>Beratungsangebote</h1>}
      <p>Wir klären Ihre wichtigsten IT-Fragen und vereinbaren Prüfumfang, Zugänge und Kosten vor dem Auftrag.</p>
    </div></section>
    <div className="wrap offer-layout">
      <nav id="angebotsauswahl" className="offer-selector" aria-label="Beratungsangebot auswählen">
        {consultingOffers.map(offer => <Link key={offer.slug} scroll={false} href={'/beratungsangebote/' + offer.slug} aria-current={selected === offer.slug ? 'page' : undefined}><span>{offer.name}</span><span aria-hidden="true">→</span></Link>)}
      </nav>
      <section className="offer-list" aria-label="Beratungsangebote im Detail">{children}</section>
    </div>
  </>;
}

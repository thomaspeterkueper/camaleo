import Link from 'next/link';
import { consultingOffers } from './consulting-offers';

function OfferLinks({ offers }) {
  return <ul className="offer-links">{offers.map(offer => (
    <li key={offer.slug}><Link href={`/beratungsangebote#${offer.slug}`}>{offer.name}<span aria-hidden="true">→</span></Link></li>
  ))}</ul>;
}

export function OffersTeaser() {
  return <section className="band" id="beratungsangebote"><div className="wrap section offer-teaser">
    <div><h2>Mit einer Bestandsaufnahme beginnen.</h2><p>Unsere Beratungsangebote helfen Ihnen, Risiken und Möglichkeiten einzuordnen, bevor Sie über größere IT-Projekte entscheiden.</p><Link className="more" href="/beratungsangebote">Alle Beratungsangebote im Überblick →</Link></div>
    <OfferLinks offers={consultingOffers} />
  </div></section>;
}

export function RelatedOffers({ slug }) {
  const relevant = consultingOffers.filter(offer => offer.related.includes(slug));
  if (!relevant.length) return null;
  return <section className="wrap section related-offers" aria-labelledby="related-offers-title">
    <h2 id="related-offers-title">Passende Beratungsangebote</h2>
    <OfferLinks offers={relevant} />
  </section>;
}

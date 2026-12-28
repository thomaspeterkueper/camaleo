import Link from 'next/link';
import { consultingOffers } from './consulting-offers';

function OfferLinks({ offers }) {
  return <ul className="offer-links">{offers.map(offer => (
    <li key={offer.slug}><Link href={`/beratungsangebote/${offer.slug}`}>{offer.name}<span aria-hidden="true">→</span></Link></li>
  ))}</ul>;
}

export function RelatedOffers({ slug }) {
  const relevant = consultingOffers.filter(offer => offer.related.includes(slug));
  if (!relevant.length) return null;
  return <section className="wrap section related-offers" aria-labelledby="related-offers-title">
    <h2 id="related-offers-title">Passende Beratungsangebote</h2>
    <OfferLinks offers={relevant} />
  </section>;
}

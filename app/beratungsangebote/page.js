import Link from 'next/link';
import { consultingOffers } from '../consulting-offers';
import OfferShell from '../offer-shell';
import { pageMetadata, breadcrumbSchema } from '../seo';
import JsonLd from '../json-ld';

export const metadata = pageMetadata('Beratungsangebote', 'Konkrete Einstiegsangebote für Microsoft 365, KI, Datensicherung, Netzwerke und IT-Strategie.', '/beratungsangebote');

export default function ConsultingOffersPage() {
  return <>
    <JsonLd data={breadcrumbSchema('Beratungsangebote', '/beratungsangebote')} />
    <OfferShell>
      {consultingOffers.map(offer => <article className="offer-summary" key={offer.slug} id={offer.slug}>
        <h2><Link href={'/beratungsangebote/' + offer.slug}>{offer.name}</Link></h2>
        <p>{offer.intro}</p>
        <Link className="more" href={'/beratungsangebote/' + offer.slug}>Umfang und Ergebnisse ansehen →</Link>
      </article>)}
    </OfferShell>
  </>;
}

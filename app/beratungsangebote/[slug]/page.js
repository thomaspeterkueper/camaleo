import Link from 'next/link';
import { notFound } from 'next/navigation';
import { consultingOffers } from '../../consulting-offers';
import OfferShell from '../../offer-shell';
import { pageMetadata, nestedBreadcrumbSchema, offerSchema } from '../../seo';
import JsonLd from '../../json-ld';

export const dynamicParams = false;
export function generateStaticParams() { return consultingOffers.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
  const {slug} = await params;
  const offer = consultingOffers.find(o => o.slug === slug);
  return offer ? pageMetadata(offer.name, offer.intro, '/beratungsangebote/' + slug) : {};
}
export default async function OfferPage({params}) {
  const {slug} = await params;
  const offer = consultingOffers.find(o => o.slug === slug);
  if (!offer) notFound();
  return <>
    <JsonLd data={[nestedBreadcrumbSchema('Beratungsangebote', '/beratungsangebote', offer.name, '/beratungsangebote/' + slug), offerSchema(offer)]} />
    <OfferShell selected={slug}>
      <article className="offer-detail">
        <h1 className="offer-detail-title">{offer.name}</h1>
        <p className="offer-intro">{offer.intro}</p>
        <p className="offer-audience"><strong>Für:</strong> {offer.forWhom}</p>
        <div className="offer-content">
          <div className="offer-scope"><h2>Was wir betrachten</h2><ul>{offer.scope.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div className="offer-outcome"><h2>Was Sie erhalten</h2><ul>{offer.deliverables.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <p className="offer-limits">{offer.limits}</p>
        <div className="offer-actions"><Link className="button" href="/#kontakt" aria-label={`Kontakt zu ${offer.name}`}>Beratung anfragen →</Link><Link href={'/' + offer.primary} className="more">Zugehörige Leistung →</Link></div>
        <Link className="offer-return" href="/beratungsangebote">← Weitere Angebote auswählen</Link>
      </article>
    </OfferShell>
  </>;
}

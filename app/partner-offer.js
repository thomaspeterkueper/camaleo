import Link from 'next/link';
import { partnerOffers, publicPartnerUrl } from './partner-offers.mjs';

export default function PartnerOffer({ slug }) {
  const offer = partnerOffers[slug];
  if (!offer) return null;
  const url = publicPartnerUrl(offer.publicUrl);
  return (
    <section className="wrap partner-offer" aria-labelledby="partner-offer-title">
      <div className="partner-panel">
        <div>
          <h2 id="partner-offer-title">{offer.title}</h2>
          <p>{offer.description}</p>
        </div>
        <div className="partner-actions">
          <Link className="button" href="/#kontakt">{offer.contactLabel} <span aria-hidden="true">→</span></Link>
          {url && <>
            <a className="partner-link" href={url} rel="sponsored" aria-describedby="partner-disclosure">{offer.externalLabel} <span aria-hidden="true">↗</span></a>
            <p id="partner-disclosure" className="partner-disclosure">{offer.disclosure}</p>
          </>}
        </div>
      </div>
    </section>
  );
}

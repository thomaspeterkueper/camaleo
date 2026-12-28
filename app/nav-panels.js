import Link from 'next/link';
import { Symbol, symbolFor } from './service-pictures';
import { ContactLinks } from './contact';
import { areas } from './areas';
import { services } from './services';
import { claims } from './claims';

const Entry = ({ slug, name, note }) => <li><Link href={'/' + slug}><Symbol name={symbolFor(slug)} /><span>{name}{note && <small>{note}</small>}</span></Link></li>;

export const navPanels = {
  services: <>
    {claims.map(c => <section key={c.claim} className={`panel-group claim-tone-${c.claim}`}><h2>{c.name}</h2>
      <ul>{areas.filter(a => a.claim === c.claim).map(a => <Entry key={a.slug} slug={a.slug} name={a.name} />)}</ul></section>)}
    <Link className="panel-more with-arrow" href="/beratungsangebote">Mit einer Bestandsaufnahme beginnen: fünf Beratungsangebote</Link>
  </>,
  technologies: <ul>{services.map(s => <Entry key={s.slug} slug={s.slug} name={s.name} note={s.category} />)}</ul>,
  contact: <ContactLinks />
};
export const navState = {
  tones: Object.fromEntries(areas.map(a => ['/' + a.slug, a.claim])),
  technologies: services.map(s => '/' + s.slug)
};

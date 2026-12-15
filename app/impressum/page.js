import { operator as o, legalReviewed } from '../legal-data';

export const metadata = { title: 'Impressum' };

export default function Impressum() {
  return <article className="wrap section legal">
    <h1>Impressum</h1>
    {!legalReviewed && <p className="legal-notice">Entwurf zur Freigabe. Die Unternehmensangaben wurden aus dem bisherigen Impressum übernommen und müssen vor Veröffentlichung bestätigt werden.</p>}
    <h2>Angaben gemäß § 5 DDG</h2>
    <p>{o.name}<br/>Inhaber: {o.owner}<br/>{o.street}<br/>{o.city}<br/>{o.country}</p>
    <h2>Kontakt</h2>
    <p>Telefon: <a href="tel:+496996244850">{o.phone}</a><br/>E-Mail: <a href={'mailto:' + o.email}>{o.email}</a></p>
    <h2>Umsatzsteuer-Identifikationsnummer</h2>
    <p>{o.vatId} gemäß § 27a UStG</p>
    <h2>Verbraucherstreitbeilegung</h2>
    <p>Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
    <h2>Marken und Inhalte</h2>
    <p>Die genannten Produkt- und Herstellernamen können geschützte Marken ihrer jeweiligen Inhaber sein. Ihre Nennung dient der Beschreibung von Technologien und stellt für sich genommen keine Aussage über einen Partnerstatus dar.</p>
  </article>;
}

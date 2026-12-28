import { Symbol } from './service-pictures';
import { operator } from './legal-data';

export function ContactLinks() {
  return <address>
    <a className="contact-main" href={'tel:' + operator.phone.replace(/\s/g, '')}><Symbol name="call" />{operator.phone}</a>
    <a className="contact-main" href={'mailto:' + operator.email}><Symbol name="mail" />{operator.email}</a>
    <p><Symbol name="pin" /><span>{operator.owner}, CAMALEO<br />{operator.street}<br />{operator.city}</span></p>
  </address>;
}

export default function Contact() {
  return <section id="kontakt" className="contact"><div className="wrap section contact-grid">
    <div><h2>Was möchten Sie verbessern?</h2><p>Schildern Sie kurz Ihr Vorhaben. Wir betrachten es im Zusammenhang mit Ihrer bestehenden IT.</p></div>
    <ContactLinks />
  </div></section>;
}

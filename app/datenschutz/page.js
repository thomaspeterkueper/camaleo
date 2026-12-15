import Link from 'next/link';
import { operator as o, legalReviewed } from '../legal-data';

export const metadata = { title: 'Datenschutzerklärung' };

export default function Datenschutz() {
  return <article className="wrap section legal">
    <h1>Datenschutzerklärung</h1>
    {!legalReviewed && <p className="legal-notice">Entwurf für die neue Website. Hosting-Vertrag, tatsächliche Protokollierung, Aufbewahrung, Empfänger und Projektkonfiguration sind vor dem öffentlichen Livegang zu bestätigen.</p>}
    <h2>1. Verantwortlicher</h2>
    <p>{o.name}, Inhaber: {o.owner}<br/>{o.street}<br/>{o.city}, {o.country}<br/>E-Mail: <a href={'mailto:' + o.email}>{o.email}</a><br/>Telefon: <a href="tel:+496996244850">{o.phone}</a></p>
    <h2>2. Bereitstellung der Website und Hosting</h2>
    <p>Für die Bereitstellung dieser Website ist Vercel als Hosting-Anbieter vorgesehen. Beim Aufruf werden technisch erforderliche Verbindungsdaten verarbeitet. Dazu können die IP-Adresse, der angeforderte Pfad, der Zeitpunkt, HTTP-Informationen und Angaben zum Browser gehören. Die Verarbeitung dient der Auslieferung der Website sowie dem sicheren und stabilen Betrieb. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse besteht im zuverlässigen Betrieb und im Schutz der Website.</p>
    <p>Vercel Inc. hat seinen Sitz in den USA. Bei Nutzung des globalen Hosting-Dienstes kann eine Verarbeitung auch außerhalb des Europäischen Wirtschaftsraums erfolgen. Der konkret geltende Auftragsverarbeitungsvertrag, beteiligte Unterauftragnehmer, Übermittlungsgrundlagen nach Art. 44 ff. DSGVO und Aufbewahrungsfristen müssen vor der öffentlichen Freigabe abschließend geprüft und hier konkretisiert werden.</p>
    <p>Informationen des Anbieters: <a href="https://vercel.com/legal/privacy-notice">Vercel Privacy Notice</a> und <a href="https://vercel.com/legal/dpa">Data Processing Addendum</a>.</p>
    <h2>3. Kontaktaufnahme</h2>
    <p>Wenn Sie uns per E-Mail oder telefonisch kontaktieren, verarbeiten wir die mitgeteilten Kontaktdaten und den Inhalt Ihrer Anfrage zur Bearbeitung. Bei vertragsbezogenen Anfragen ist Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage, bei sonstigen Anfragen Art. 6 Abs. 1 lit. f DSGVO (Interesse an der Bearbeitung von Anfragen). Die Daten werden gelöscht, sobald der Zweck entfällt, soweit keine gesetzlichen Aufbewahrungspflichten oder berechtigten Gründe für eine weitere Speicherung bestehen. Die konkret eingesetzten Kommunikationsdienstleister und Löschfristen werden vor Freigabe ergänzt.</p>
    <h2>4. Cookies und ähnliche Technologien</h2>
    <p>Der aktuelle Website-Code enthält keine Werbe- oder Analyse-Tracker, keine extern eingebetteten Medien und kein Kontaktformular. Schriftarten und Logo werden ohne externe Schrift- oder Bilddienste eingebunden. Die tatsächlich eingesetzten Hosting-, Sicherheits- und Vorschaufunktionen sowie etwaige Zugriffe auf Endgeräte sind vor Freigabe nach § 25 TDDDG zu prüfen. Nicht notwendige Zugriffe werden nicht ohne erforderliche Einwilligung eingesetzt.</p>
    <h2>5. Externe Links</h2>
    <p>Links auf Herstellerseiten und andere externe Websites führen zu Angeboten Dritter. Erst beim Aufruf solcher Links werden Verbindungsdaten an den jeweiligen Anbieter übermittelt. Für dessen eigenständige Datenverarbeitung gelten seine Datenschutzhinweise.</p>
    <h2>6. Ihre Rechte</h2>
    <p>Unter den gesetzlichen Voraussetzungen haben Sie das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18) und Datenübertragbarkeit (Art. 20). Soweit eine Verarbeitung auf berechtigten Interessen beruht, können Sie aus Gründen Ihrer besonderen Situation nach Art. 21 DSGVO widersprechen; gegen Direktwerbung ist der Widerspruch jederzeit möglich. Eine erteilte Einwilligung können Sie mit Wirkung für die Zukunft widerrufen.</p>
    <p>Sie können sich nach Art. 77 DSGVO bei einer Datenschutzaufsichtsbehörde beschweren, insbesondere bei der Behörde an Ihrem Aufenthaltsort, Arbeitsplatz oder dem Ort des vermuteten Verstoßes. Für den angegebenen Unternehmenssitz kommt der <a href="https://datenschutz.hessen.de/">Hessische Beauftragte für Datenschutz und Informationsfreiheit</a> in Betracht.</p>
    <h2>7. Weitere Informationen</h2>
    <p>Eine automatisierte Entscheidung im Sinne von Art. 22 DSGVO ist im aktuellen Website-Code nicht vorgesehen. Die Angabe von Kontaktdaten ist für den reinen Besuch der Website nicht erforderlich; für die Bearbeitung einer Kontaktanfrage werden die erforderlichen Angaben benötigt. Fragen zum Datenschutz richten Sie bitte an die oben genannte Kontaktadresse. Weitere Unternehmensangaben finden Sie im <Link href="/impressum">Impressum</Link>.</p>
  </article>;
}

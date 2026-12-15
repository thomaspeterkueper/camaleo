import Link from 'next/link';
import { pageMetadata, breadcrumbSchema } from '../seo';
import JsonLd from '../json-ld';

export const metadata = pageMetadata('Wissen & Praxis – IT für Unternehmen', 'Praktische Fragen zu Microsoft 365, Datensicherung, E-Mail-Betrug, Netzwerken, IT-Betreuung und künstlicher Intelligenz.', '/wissen');

const guides = [
  { id: 'backup', title: 'Benötigt mein Unternehmen eine zusätzliche Microsoft-365-Datensicherung?', text: 'Entscheidend ist, welche Daten Sie nach einem Vorfall benötigen, wie lange sie aufbewahrt werden müssen und wie schnell Ihr Betrieb wieder arbeitsfähig sein soll. Vergleichen Sie die vorhandenen Wiederherstellungsfunktionen mit diesen Anforderungen.', steps: ['Geschäftskritische Daten und Aufbewahrung festlegen.', 'Vorhandene Wiederherstellungsfunktionen und zusätzliche Sicherungen vergleichen.', 'Wiederherstellung ausgewählter Daten regelmäßig testen und dokumentieren.'], href: '/datensicherung', source: ['Microsoft Learn: Microsoft 365 Backup', 'https://learn.microsoft.com/de-de/microsoft-365/backup/backup-overview'] },
  { id: 'betreuung', title: 'Was bestimmt die Kosten einer professionellen IT-Betreuung?', text: 'Nicht nur die Anzahl der Geräte zählt. Auch Standorte, Betriebszeiten, gewünschte Reaktionszeiten, vorhandene Dokumentation und der Umfang der Unterstützung beeinflussen den Aufwand. Ein konkretes Angebot sollte diese Leistungen nachvollziehbar benennen.', steps: ['Geräte, Benutzer und Standorte erfassen.', 'Benötigte Leistungen und Reaktionszeiten definieren.', 'Laufende Betreuung und einmalige Projekte getrennt kalkulieren.'], href: '/it-betreuung' },
  { id: 'betrug', title: 'Wie schützen wir uns vor gefälschten Rechnungen?', text: 'Technische E-Mail-Sicherheit und klare organisatorische Regeln gehören zusammen. Eine scheinbar vertraute Absenderadresse allein ist kein ausreichender Nachweis, dass eine Nachricht echt ist.', steps: ['E-Mail-Schutz und Absenderprüfung konfigurieren.', 'Änderungen von Bankverbindungen über einen unabhängigen, bekannten Kontaktweg bestätigen.', 'Mitarbeiter schulen und verdächtige Nachrichten unkompliziert melden lassen.'], href: '/it-sicherheit' },
  { id: 'netzwerk', title: 'Wann lohnt sich ein zentral verwaltetes Netzwerk?', text: 'Wenn mehrere Access-Points, getrennte Gastnetze oder Standorte zu betreuen sind, kann eine gemeinsame Verwaltungsplattform die Übersicht erleichtern. Die Auswahl der Geräte richtet sich nach Abdeckung, Kapazität, Sicherheit und Ausfallsicherheit.', steps: ['Bestehendes Netzwerk und Störungsursachen erfassen.', 'Funkabdeckung und getrennte Netze planen.', 'Verfügbarkeit und gegebenenfalls eine zweite Internetleitung prüfen.'], href: '/it-infrastruktur' },
  { id: 'ki', title: 'Wie führen wir KI verantwortungsvoll im Unternehmen ein?', text: 'Beginnen Sie mit einer konkreten Aufgabe und einem überprüfbaren Ziel. Legen Sie vor dem Einsatz fest, welche Daten verarbeitet werden dürfen, wer Zugriff erhält und wie Ergebnisse kontrolliert werden.', steps: ['Aufgaben, Nutzen und Risiken erfassen.', 'Datenflüsse, Anbieter, Vertragsgrundlagen und Berechtigungen prüfen.', 'Mit einem überschaubaren Pilotprojekt beginnen und Ergebnisse bewerten.'], href: '/ki-automatisierung' }
];

export default function Wissen() {
  return <>
    <JsonLd data={breadcrumbSchema('Wissen & Praxis', '/wissen')} />
    <section className="hero"><div className="wrap"><p className="eyebrow">CAMALEO · Wissen & Praxis</p><h1>IT verständlich erklärt.</h1><p className="lead">Orientierung für Entscheider: konkrete Fragen, nachvollziehbare Antworten und nächste Schritte.</p></div></section>
    <section className="wrap section legal"><nav aria-label="Themenübersicht">{guides.map(g => <a key={g.id} href={'#'+g.id}>{g.title}</a>)}</nav>{guides.map(g => <article id={g.id} key={g.id} className="section"><h2>{g.title}</h2><p>{g.text}</p><ol>{g.steps.map(step => <li key={step}>{step}</li>)}</ol>{g.source && <p className="note">Weiterführende Informationen: <a href={g.source[1]}>{g.source[0]}</a></p>}<Link href={g.href}>Passende CAMALEO-Leistung ansehen →</Link></article>)}</section>
  </>;
}

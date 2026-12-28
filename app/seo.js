import { legalReviewed } from './legal-data';
export { contentPaths } from './route-catalog';
import { isIndexingAllowed } from './indexing-policy';

// Both explicit approval and the production environment are required.
// Preview deployments never become indexable, even if they inherit the flag.
export const siteUrl = 'https://www.camaleo.de';
export const indexingEnabled = isIndexingAllowed(legalReviewed, process.env.CAMALEO_PUBLIC_INDEXING, process.env.VERCEL_ENV);
export const siteDescription = 'CAMALEO – IT-Beratung für Unternehmen: Microsoft 365, Datensicherung, E-Mail-Sicherheit, Netzwerke, IT-Betreuung, Telefonie, Websites und KI.';
export const absolute = (path = '/') => new URL(path, siteUrl).href;
export const robotsMetadata = { index: indexingEnabled, follow: indexingEnabled };
const descriptions = {
  'cloud-modern-workplace': 'Microsoft 365 für Unternehmen: sichere Zusammenarbeit im Büro und Homeoffice, Zugriffsschutz und zentrale Geräteverwaltung.',
  datensicherung: 'Zusätzliche Datensicherung für Microsoft 365, Wiederherstellungstests und Planung für den Ernstfall mit CAMALEO.',
  'it-sicherheit': 'E-Mail-Sicherheit, Schutz vor Phishing und gefälschten Rechnungen sowie Mitarbeiterschulungen mit CAMALEO.',
  'it-infrastruktur': 'Unternehmensnetzwerke mit UniFi: WLAN, getrennte Netze, Firewall, Standortvernetzung und Ausfallsicherheit.',
  'it-betreuung': 'IT-Betreuung für Unternehmen: Überwachung, Sicherheitsupdates, Fernwartung und nachvollziehbare Dokumentation.',
  kommunikation: 'Cloud-Telefonie mit Placetel, Rufnummernmitnahme, Erreichbarkeit und Integration in Microsoft Teams.',
  'it-consulting': 'Herstellerübergreifende IT-Beratung, Planung von Lizenzen, Infrastruktur, Kosten und Umstellungen.',
  'websites-software': 'Unternehmenswebsites, individuelle Webanwendungen und Schnittstellen passend zu Ihren Geschäftsabläufen.',
  'ki-automatisierung': 'KI-Beratung und AI Engineering für Unternehmen: Strategie, sichere KI-Assistenten, Agenten, Automatisierung und kontrollierte Einführung.'
};
export function pageMetadata(title, description, path) {
  return {
    title, description,
    ...(indexingEnabled ? { alternates: { canonical: absolute(path) } } : {}),
    openGraph: { type: 'website', locale: 'de_DE', siteName: 'CAMALEO', title, description,
      ...(indexingEnabled ? { url: absolute(path) } : {}) },
    robots: robotsMetadata
  };
}
export function entryMetadata(entry) {
  return pageMetadata(entry.name, descriptions[entry.slug] || entry.intro, '/' + entry.slug);
}
export const organization = {
  '@type': 'Organization', '@id': absolute('/#organization'), name: 'CAMALEO',
  url: absolute('/'), logo: absolute('/brand/camaleo-logo.webp'),
  description: siteDescription
};
export const website = { '@type': 'WebSite', '@id': absolute('/#website'),
  url: absolute('/'), name: 'CAMALEO', inLanguage: 'de', publisher: { '@id': organization['@id'] } };
export function serviceSchema(area) {
  return { '@type': 'Service', '@id': absolute('/' + area.slug + '#service'),
    name: area.name, description: area.intro, url: absolute('/' + area.slug),
    provider: { '@id': organization['@id'] } };
}
export function breadcrumbSchema(name, path) {
  return { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: absolute('/') },
    { '@type': 'ListItem', position: 2, name, item: absolute(path) }
  ] };
}
export function nestedBreadcrumbSchema(parentName, parentPath, name, path) {
  return { '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Startseite', item: absolute('/') },
    { '@type': 'ListItem', position: 2, name: parentName, item: absolute(parentPath) },
    { '@type': 'ListItem', position: 3, name, item: absolute(path) }
  ] };
}
export function offerSchema(offer) {
  const path = '/beratungsangebote/' + offer.slug;
  return { '@type': 'Service', '@id': absolute(path + '#service'), name: offer.name, description: offer.intro, url: absolute(path), provider: { '@id': organization['@id'] } };
}
export function guideSchema(guide) {
  const path = '/wissen/' + guide.slug;
  return { '@type': 'Article', '@id': absolute(path + '#article'), headline: guide.title, description: guide.summary, inLanguage: 'de', mainEntityOfPage: absolute(path), publisher: { '@id': organization['@id'] } };
}

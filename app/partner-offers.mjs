// Only enter URLs explicitly approved for public use by CAMALEO and the partner.
// Never enter a portal login, API token, customer information or a guessed tracking ID.
export const partnerOffers = {
  placetel: {
    title: 'Placetel für Ihr Unternehmen',
    description: 'Wir unterstützen Sie bei der Auswahl der Telefonielösung, der Rufnummernübernahme und der Einrichtung.',
    contactLabel: 'Placetel-Beratung anfragen',
    publicUrl: null,
    externalLabel: 'Zu Placetel – über unseren Empfehlungslink',
    disclosure: 'Werbelink: Bei einem erfolgreichen Abschluss über diesen Link kann CAMALEO eine Provision erhalten.'
  },
  hornetsecurity: {
    title: 'Hornetsecurity – Einstieg und Vorregistrierung',
    description: 'Als Hornetsecurity Silver Partner unterstützen wir Sie bei der Auswahl einer passenden Lösung. Eine mögliche Kundenvorregistrierung stimmen wir vorab mit Ihnen ab.',
    contactLabel: 'Vorregistrierung besprechen',
    publicUrl: null,
    externalLabel: 'Zur Kundenvorregistrierung bei Hornetsecurity',
    disclosure: 'Externe Partnerseite. Eine Registrierung erfolgt erst dort und nach Ihrer eigenen Eingabe.'
  }
};

// Fail closed for absent or malformed URLs. The release checklist still requires
// manual review of the destination, program eligibility and public-use permission.
export function publicPartnerUrl(value) {
  if (typeof value !== 'string' || value !== value.trim() || !value.startsWith('https://')) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password && url.hostname.includes('.') && !url.hash ? value : null;
  } catch {
    return null;
  }
}

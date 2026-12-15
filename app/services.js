export const services = [
  {
    slug: 'microsoft-365',
    businessBenefit: "Ihre Mitarbeiter können auf freigegebene Dateien und Kommunikation zugreifen, während Zugriffsrechte, Geräte und Lizenzen zentral abgestimmt werden. So lassen sich Zusammenarbeit und Schutz von Firmendaten gemeinsam planen.", number: '01', name: 'Microsoft 365', category: 'Modern Workplace',
    headline: 'Zusammenarbeiten. Sicher und von überall.',
    intro: 'Microsoft 365 verbindet Kommunikation, Dokumente, Identitäten und Geräte. Entscheidend ist, dass diese Dienste zu Ihren Arbeitsabläufen passen und sicher eingerichtet sind.',
    topics: [
      ['E-Mail und Zusammenarbeit', 'Exchange Online, Teams, SharePoint und OneDrive sinnvoll strukturieren.'],
      ['Identitäten und Zugriff', 'Microsoft Entra ID, Mehrfaktorauthentifizierung und Conditional Access nach Lizenz und Sicherheitsbedarf.'],
      ['Geräte und Sicherheit', 'Intune, Defender for Business und passende Richtlinien für verwaltete Endgeräte.'],
      ['Lizenzen und Migration', 'Business Basic, Standard und Premium bedarfsgerecht vergleichen; Migration und laufende Administration planen.'],
      ['KI im Arbeitsalltag', 'Copilot-Einsatz, Berechtigungen und Datenschutz vor der Einführung prüfen.']
    ],
    additionalSources: [{label: 'Microsoft Learn: Microsoft 365 Backup', url: 'https://learn.microsoft.com/de-de/microsoft-365/backup/backup-overview'}],
    source: 'https://www.microsoft.com/de-de/security/business/microsoft365-business-premium'
  },
  {
    slug: 'hornetsecurity',
    businessBenefit: "E-Mail-Schutz, Schulungen und zusätzliche Datensicherung können das Risiko von Betrug und Datenverlust reduzieren. Wir stimmen die benötigten Funktionen auf Ihren Betrieb ab und planen die Wiederherstellung vor einem Vorfall.", number: '02', name: 'Hornetsecurity', category: 'Cybersecurity',
    headline: 'Schutz für Kommunikation und Unternehmensdaten.',
    intro: 'Microsoft 365 braucht ein Sicherheitskonzept, das auch Wiederherstellung, menschliche Fehler und E-Mail-Bedrohungen berücksichtigt. Hornetsecurity bietet ergänzende Dienste für diese Aufgaben.',
    topics: [
      ['E-Mail-Sicherheit', 'Spam, Phishing und Schadsoftware filtern; SPF, DKIM und DMARC im Gesamtkonzept berücksichtigen.'],
      ['Backup und Recovery', '365 Total Backup und Wiederherstellung für relevante Microsoft-365-Daten prüfen und testen.'],
      ['Archivierung und Verschlüsselung', 'Aufbewahrung, Zugriff und Schutz vertraulicher Kommunikation anhand der Anforderungen planen.'],
      ['Security Awareness', 'Schulungen und Phishing-Simulationen passend zum Unternehmen auswählen.'],
      ['365 Total Protection', 'Leistungsumfang der verfügbaren Pakete vergleichen und mit vorhandenen Microsoft-Sicherheitsfunktionen abstimmen.']
    ],
    additionalSources: [{label: '365 Total Backup: unterstützte Sicherungsinhalte', url: 'https://support.hornetsecurity.com/hc/en-us/articles/19687847835793-What-Office365-features-do-you-support-backing-up'}],
    source: 'https://www.hornetsecurity.com/de/services/365-total-protection/'
  },
  {
    slug: 'placetel',
    businessBenefit: "Kunden erreichen Ihre Mitarbeiter über die vereinbarten Rufnummern und Arbeitsplätze. Die Cloud-Telefonie lässt sich bei Veränderungen im Unternehmen anpassen.", number: '03', name: 'Placetel', category: 'Cloud-Telefonie',
    headline: 'Erreichbar bleiben. Unabhängig vom Standort.',
    intro: 'Eine Cloud-Telefonanlage kann Büro, Homeoffice und weitere Standorte verbinden. Die passende Lösung richtet sich nach Rufnummern, Endgeräten, Arbeitsabläufen und vorhandener IT.',
    topics: [
      ['Cloud-Telefonanlage', 'Rufgruppen, Weiterleitungen, Warteschlangen und mobile Erreichbarkeit planen.'],
      ['Microsoft Teams', 'Telefonie ins öffentliche Netz über die passende Placetel-Integration prüfen.'],
      ['Migration und Rufnummern', 'Portierung, Endgeräte, Netzqualität und Umstellung vorbereiten.'],
      ['Unified Communications', 'Telefonie, Meetings und Messaging mit passenden Webex-Angeboten verbinden.'],
      ['KI-Telefonassistenz', 'Placetel AI für ausgewählte Anrufprozesse prüfen; Transparenz und Datenschutz berücksichtigen.']
    ],
    source: 'https://www.placetel.de/cloud-telefonanlage'
  },
  {
    slug: 'ninjaone',
    businessBenefit: "Sie erhalten einen Überblick über den Zustand Ihrer betreuten Geräte und können Wartung, Sicherheitsupdates und Unterstützung planbarer organisieren.", number: '04', name: 'NinjaOne / NinjaRMM', category: 'IT-Betreuung & Monitoring',
    headline: 'IT-Systeme zentral überwachen und verwalten.',
    intro: 'NinjaOne RMM unterstützt die Überwachung, Fernwartung und Verwaltung von Endgeräten. Gemeinsam lassen sich geeignete Richtlinien, Wartungsprozesse und Verantwortlichkeiten definieren.',
    topics: [
      ['Monitoring', 'Gerätezustände und wichtige Systemereignisse erfassen und Benachrichtigungen sinnvoll konfigurieren.'],
      ['Patchmanagement', 'Updates anhand abgestimmter Richtlinien und Wartungsfenster verwalten.'],
      ['Fernwartung', 'Autorisierte Unterstützung und Fernzugriff mit geeigneten Zugriffskontrollen organisieren.'],
      ['Automatisierung', 'Wiederkehrende Wartungsaufgaben und Softwarebereitstellung standardisieren.']
    ],
    source: 'https://www.ninjaone.com/de/rmm/'
  },
  {
    slug: 'unifi',
    businessBenefit: "Ein auf Ihren Standort abgestimmtes Netzwerk unterstützt zuverlässige Arbeitsabläufe, ermöglicht getrennte Gastzugänge und kann bei passenden Komponenten auf einen zweiten Internetanschluss ausweichen.", number: '05', name: 'Ubiquiti UniFi', category: 'IT-Infrastruktur & Netzwerktechnik',
    headline: 'Professionelle Netzwerke zentral verwalten.',
    intro: 'UniFi verbindet Gateways, Switches und WLAN-Access-Points in einer gemeinsamen Verwaltungsplattform. CAMALEO plant und integriert die Komponenten entsprechend Standort, Sicherheitsbedarf und Verfügbarkeit.',
    topics: [
      ['Planung und WLAN', 'Netzwerkbestand, Abdeckung, Kapazität und geeignete Access-Points für Büro, Gewerbe und mehrere Standorte bewerten.'],
      ['Switching und PoE', 'Managed Switches, Uplinks und Stromversorgung für Access-Points und weitere Netzwerkgeräte dimensionieren.'],
      ['Netzwerksegmentierung', 'VLANs, Gastnetzwerke, IoT-Netze und 802.1X-Authentifizierung nach Anforderungen und Geräteunterstützung planen.'],
      ['Gateways und Firewall', 'Routing, Firewall-Regeln und IDS/IPS abhängig von Gerätemodell und Durchsatzanforderungen abstimmen.'],
      ['Standortvernetzung und Ausfallsicherheit', 'Site-to-Site-VPN und Dual-WAN mit Failover für geeignete Gateways konzipieren.'],
      ['Betrieb und Dokumentation', 'Zentrale Verwaltung, Monitoring, Updates, Konfigurationssicherung und Fehleranalyse organisieren.']
    ],
    source: 'https://ui.com/eu/de/cloud-gateways'
  }
];

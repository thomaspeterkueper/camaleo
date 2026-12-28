export const serviceDiagrams = {
  "cloud-modern-workplace": {
    "type": "connection",
    "title": "Ein Arbeitsplatz, mehrere Arbeitsorte",
    "groups": [
      {
        "title": "Arbeitsorte",
        "items": [
          "Büro",
          "Homeoffice",
          "Unterwegs"
        ]
      },
      {
        "title": "Identität & Zugriff",
        "items": [
          "Benutzerkonten",
          "Geräte- und Zugriffsregeln"
        ]
      },
      {
        "title": "Microsoft 365",
        "items": [
          "E-Mail & Kalender",
          "Dateien & Zusammenarbeit",
          "Besprechungen"
        ]
      }
    ],
    "links": [
      "Anmeldung",
      "Freigaben"
    ],
    "caption": "Die Zugriffsregeln verbinden die Arbeitsorte mit den benötigten Diensten."
  },
  "datensicherung": {
    "type": "connection",
    "title": "Sicherung und Wiederherstellung getrennt denken",
    "groups": [
      {
        "title": "Produktivdaten",
        "items": [
          "Postfächer",
          "Dateien",
          "Weitere vereinbarte Daten"
        ]
      },
      {
        "title": "Separate Sicherung",
        "items": [
          "Aufbewahrung",
          "Wiederherstellungspunkte"
        ]
      },
      {
        "title": "Wiederherstellung",
        "items": [
          "Ausgewählte Daten zurückholen",
          "Ergebnis überprüfen"
        ]
      }
    ],
    "links": [
      "Sichern",
      "Zurückholen"
    ],
    "caption": "Beispiel für ein Sicherungskonzept. Getrennte Sicherung und Wiederherstellungstest ergänzen die Funktionen des Produktivsystems."
  },
  "it-sicherheit": {
    "type": "layers",
    "title": "Mehrere Schutzebenen ergänzen einander",
    "layers": [
      [
        "Organisation",
        "Schulung, Meldewege und unabhängige Freigabe kritischer Vorgänge"
      ],
      [
        "Kommunikation",
        "E-Mail-Filter und Absenderprüfung"
      ],
      [
        "Zugriff",
        "Berechtigungen und zusätzliche Anmeldeprüfung"
      ],
      [
        "Daten",
        "Getrennte Sicherungen und Wiederherstellung"
      ]
    ],
    "caption": "Die Maßnahmen reduzieren unterschiedliche Risiken. Keine einzelne Schutzebene verhindert jeden Vorfall."
  },
  "it-infrastruktur": {
    "type": "connection",
    "title": "Ein Netzwerk mit getrennten Bereichen",
    "groups": [
      {
        "title": "Internet",
        "items": [
          "Hauptanschluss",
          "Optional: zweiter Anschluss"
        ]
      },
      {
        "title": "Gateway & Firewall",
        "items": [
          "Zugriffsregeln",
          "Routing und ggf. Failover"
        ]
      },
      {
        "title": "Getrennte Netze",
        "items": [
          "Büro & Arbeitsplätze",
          "Gäste",
          "IoT & Drucker"
        ]
      }
    ],
    "links": [
      "Anbindung",
      "Segmentierung"
    ],
    "caption": "Vereinfachtes Beispiel: Die Firewall regelt die benötigten Verbindungen zwischen Netzbereichen und zum Internet."
  },
  "it-betreuung": {
    "type": "cycle",
    "title": "IT-Betreuung als laufender Kreislauf",
    "nodes": [
      [
        "Überwachen",
        "Geräte und relevante Ereignisse"
      ],
      [
        "Bewerten",
        "Prioritäten und Zuständigkeit"
      ],
      [
        "Bearbeiten",
        "Wartung oder Unterstützung"
      ],
      [
        "Auswerten",
        "Dokumentation und Anpassung"
      ]
    ],
    "center": "Laufender Betrieb",
    "caption": "Die Ergebnisse aus Wartung und Support fließen in die weitere Überwachung und Planung ein."
  },
  "kommunikation": {
    "type": "connection",
    "title": "Eine Rufnummer, mehrere erreichbare Arbeitsplätze",
    "groups": [
      {
        "title": "Eingehender Anruf",
        "items": [
          "Geschäftsrufnummer"
        ]
      },
      {
        "title": "Cloud-Telefonanlage",
        "items": [
          "Rufgruppe",
          "Zeit- und Weiterleitungsregeln"
        ]
      },
      {
        "title": "Erreichbare Mitarbeiter",
        "items": [
          "Bürotelefon",
          "Homeoffice",
          "Mobil oder Teams*"
        ]
      }
    ],
    "links": [
      "Anruf",
      "Verteilen"
    ],
    "caption": "Beispiel einer Rufverteilung. *Teams-Telefonie setzt eine geeignete Integration und Lizenzierung voraus."
  },
  "it-consulting": {
    "type": "criteria",
    "title": "Drei Perspektiven auf eine IT-Entscheidung",
    "nodes": [
      [
        "Nutzen",
        "Welche Anforderungen erfüllt die Lösung?"
      ],
      [
        "Kosten",
        "Was kostet Anschaffung und Betrieb?"
      ],
      [
        "Risiko",
        "Welche Abhängigkeiten entstehen?"
      ]
    ],
    "center": "Begründete Empfehlung",
    "caption": "Die Gewichtung der Kriterien richtet sich nach den Zielen Ihres Unternehmens."
  },
  "websites-software": {
    "type": "cycle",
    "title": "Software wächst mit überprüfbarem Feedback",
    "nodes": [
      [
        "Anforderungen",
        "Aufgaben und gewünschter Nutzen"
      ],
      [
        "Prototyp",
        "Funktion und Gestaltung erproben"
      ],
      [
        "Test & Feedback",
        "Nutzung und Fehler prüfen"
      ],
      [
        "Anpassen",
        "Verbesserungen priorisieren"
      ]
    ],
    "center": "Nutzbare Lösung",
    "caption": "Ein iterativer Entwicklungszyklus hilft, Anforderungen früh zu überprüfen, bevor weitere Funktionen umgesetzt werden."
  },
  "ki-automatisierung": {
    "type": "connection",
    "title": "KI arbeitet mit Wissen und klaren Grenzen",
    "groups": [
      {
        "title": "Freigegebene Eingaben",
        "items": [
          "Aufgabe oder Frage",
          "Freigegebene Wissensquellen"
        ]
      },
      {
        "title": "KI-Assistent",
        "items": [
          "Modell und Kontextabruf (RAG)",
          "Begrenzte Werkzeugrechte"
        ]
      },
      {
        "title": "Ergebnis & Kontrolle",
        "items": [
          "Antwortentwurf mit Quellen, soweit verfügbar",
          "Freigabe vor kritischen Aktionen"
        ]
      }
    ],
    "links": [
      "Kontext",
      "Prüfen"
    ],
    "caption": "Beispielarchitektur: Datenzugriff und ausführbare Aktionen werden auf die Aufgabe begrenzt. Kritische Schritte benötigen eine vereinbarte Kontrolle."
  },
  "microsoft-365": {
    "type": "branch",
    "title": "Microsoft 365: Identitäten, Geräte und Zusammenarbeit",
    "upstream": {
      "title": "Mitarbeiter und Geräte",
      "detail": "Büro, Homeoffice und mobile Arbeitsplätze"
    },
    "hub": {
      "title": "Entra ID · Intune · Zugriff",
      "detail": "Identitäten, Zugriffsbedingungen und Geräteverwaltung (nach Lizenz und Einrichtung)"
    },
    "branches": [
      [
        "Exchange Online",
        "E-Mail und Kalender"
      ],
      [
        "SharePoint & OneDrive",
        "Gemeinsame und persönliche Dateiablagen"
      ],
      [
        "Teams",
        "Chat, Meetings und Zusammenarbeit"
      ]
    ],
    "caption": "Vereinfachtes Lösungsschema: Benutzerzugriff und Geräteverwaltung werden mit den benötigten Microsoft-365-Diensten abgestimmt. Funktionsumfang und Schutzmaßnahmen hängen von Lizenz und Konfiguration ab."
  },
  "hornetsecurity": {
    "type": "layers",
    "title": "Hornetsecurity: ergänzende Schutzmaßnahmen für Microsoft 365",
    "layers": [
      [
        "E-Mail-Sicherheit",
        "Filterung verdächtiger Nachrichten und abgestimmter Absenderschutz"
      ],
      [
        "Security Awareness",
        "Schulungen und Übungsmails für Mitarbeiter"
      ],
      [
        "Archivierung & Schutz",
        "Aufbewahrung und Verschlüsselung nach Bedarf"
      ],
      [
        "365 Total Backup",
        "Zusätzliche Datensicherung und geprüfte Wiederherstellung"
      ]
    ],
    "caption": "Die dargestellten Funktionen sind mögliche Bausteine, keine pauschale Paketbeschreibung. Welche Dienste benötigt und abgedeckt werden, prüfen wir je nach Lizenz und Konfiguration."
  },
  "placetel": {
    "type": "connection",
    "title": "Placetel: Rufnummern und Arbeitsplätze verbinden",
    "groups": [
      {
        "title": "Öffentliches Telefonnetz",
        "items": [
          "Geschäftsrufnummern",
          "Eingehende und ausgehende Anrufe"
        ]
      },
      {
        "title": "Placetel Cloud-Telefonie",
        "items": [
          "Rufgruppen und Zeitregeln",
          "Weiterleitungen und Warteschlangen"
        ]
      },
      {
        "title": "Arbeitsplätze",
        "items": [
          "Tischtelefon oder geeignete App",
          "Mobil und Homeoffice",
          "Teams-Anbindung nach Konzept"
        ]
      }
    ],
    "links": [
      "Telefonie",
      "Vermittlung"
    ],
    "caption": "Beispiel für die Anrufvermittlung. Endgeräte, Rufnummernmitnahme, Netzqualität und benötigte Integrationen werden bei der Planung geprüft."
  },
  "ninjaone": {
    "type": "cycle",
    "title": "NinjaOne: Geräte verwalten und Maßnahmen nachvollziehen",
    "nodes": [
      [
        "Geräte erfassen",
        "Betreute Endgeräte und Zustand"
      ],
      [
        "Meldungen prüfen",
        "Relevante Ereignisse priorisieren"
      ],
      [
        "Maßnahmen umsetzen",
        "Patches, Fernwartung oder Automatisierung"
      ],
      [
        "Ergebnisse prüfen",
        "Änderungen und offene Aufgaben dokumentieren"
      ]
    ],
    "center": "Zentrale IT-Betreuung",
    "caption": "Vereinfachtes RMM-Betriebsmodell. Automatisierte Maßnahmen, Fernzugriffe und Reaktionszeiten richten sich nach den vereinbarten Richtlinien und Leistungen."
  },
  "unifi": {
    "type": "branch",
    "title": "UniFi: vom Internetzugang zu getrennten Netzbereichen",
    "upstream": {
      "title": "Internetanschluss",
      "detail": "Optional: zweite Leitung bei geeigneter Konfiguration"
    },
    "hub": {
      "title": "UniFi Gateway · Switches · Access-Points",
      "detail": "Firewall, Routing, Netzwerkverteilung, WLAN und ggf. PoE"
    },
    "branches": [
      [
        "Büronetz",
        "Arbeitsplätze und freigegebene Dienste"
      ],
      [
        "Gastnetz",
        "Getrennte Zugänge für Besucher"
      ],
      [
        "Geräte- und IoT-Netz",
        "Drucker, Kameras oder weitere Geräte nach Bedarf"
      ]
    ],
    "caption": "Logisches Architekturbeispiel, keine konkrete Geräteempfehlung. VLANs, Firewall-Regeln und WLAN-Abdeckung werden entsprechend dem Standort geplant und überprüft."
  }
};

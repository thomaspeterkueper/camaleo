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
  }
};

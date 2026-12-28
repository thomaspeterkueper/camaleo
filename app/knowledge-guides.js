export const knowledgeGuides = [
  {
    "slug": "microsoft-365-backup",
    "title": "Benötigt mein Unternehmen eine zusätzliche Microsoft-365-Datensicherung?",
    "summary": "Entscheidend sind die benötigten Daten, tolerierbare Verluste und die Zeit bis zur Wiederherstellung. Vergleichen Sie die vorhandenen Wiederherstellungsfunktionen mit diesen Anforderungen.",
    "sections": [
      [
        "Schutzbedarf bestimmen",
        "Welche Postfächer, Dokumente und weiteren Inhalte sind geschäftskritisch? Legen Sie Aufbewahrung, tolerierbaren Datenverlust und Wiederherstellungszeit getrennt fest."
      ],
      [
        "Vorhandene Funktionen vergleichen",
        "Erfassen Sie vorhandene Wiederherstellungsoptionen und mögliche zusätzliche Sicherungen. Prüfen Sie deren tatsächlichen Umfang, Aufbewahrung und Zugriffsmöglichkeiten anhand der eingesetzten Lizenz und Konfiguration."
      ],
      [
        "Wiederherstellung testen",
        "Wählen Sie einen klar abgegrenzten Testfall und eine geeignete Zielumgebung. Dokumentieren Sie, welche Daten verfügbar sind, wie lange die Wiederherstellung dauert und welche Lücken bestehen."
      ]
    ],
    "check": [
      "Sind geschäftskritische Daten und Zielzeiten dokumentiert?",
      "Sind Sicherungs- und Wiederherstellungsumfang bekannt?",
      "Existiert ein dokumentierter Test mit Zuständigkeiten?"
    ],
    "service": "datensicherung",
    "offer": "backup-wiederherstellungscheck",
    "sources": [
      [
        "Microsoft Learn: Microsoft 365 Backup",
        "https://learn.microsoft.com/de-de/microsoft-365/backup/backup-overview"
      ]
    ]
  },
  {
    "slug": "kosten-it-betreuung",
    "title": "Was bestimmt die Kosten einer professionellen IT-Betreuung?",
    "summary": "Nicht nur die Anzahl der Geräte zählt. Auch Standorte, Betriebszeiten, gewünschte Reaktionszeiten, vorhandene Dokumentation und Umfang der Unterstützung beeinflussen den Aufwand.",
    "sections": [
      [
        "Bestand erfassen",
        "Erfassen Sie Benutzer, Arbeitsplätze, Server, Standorte und bestehende Verträge. Entscheiden Sie, welche Systeme tatsächlich in die Betreuung aufgenommen werden sollen."
      ],
      [
        "Leistungsumfang vereinbaren",
        "Definieren Sie Meldewege, Wartungsfenster, Reaktionszeiten und Verantwortlichkeiten. Klären Sie, wie Fernwartung, Updates und besondere Systeme behandelt werden."
      ],
      [
        "Betrieb und Projekte auseinanderhalten",
        "Laufende Betreuung und einmalige Umstellungen sollten nachvollziehbar getrennt kalkuliert werden. Unbekannte Abhängigkeiten oder fehlende Dokumentation können einen zusätzlichen Analyseaufwand verursachen."
      ]
    ],
    "check": [
      "Sind alle betreuten Systeme benannt?",
      "Sind Umfang und Erreichbarkeit vereinbart?",
      "Sind einmalige Projekte gesondert kalkuliert?"
    ],
    "service": "it-betreuung",
    "offer": "it-strategiecheck",
    "sources": []
  },
  {
    "slug": "schutz-vor-rechnungsbetrug",
    "title": "Wie schützen wir uns vor gefälschten Rechnungen?",
    "summary": "Technische E-Mail-Sicherheit und klare organisatorische Regeln gehören zusammen. Eine scheinbar vertraute Absenderadresse allein ist kein ausreichender Nachweis, dass eine Nachricht echt ist.",
    "sections": [
      [
        "E-Mail-Schutz planen",
        "Prüfen Sie, wie verdächtige Nachrichten erkannt und zur Kontrolle zurückgehalten werden. Richten Sie Meldewege ein, über die Mitarbeiter verdächtige Nachrichten weitergeben können."
      ],
      [
        "Kritische Änderungen unabhängig bestätigen",
        "Wenn sich Zahlungsdaten ändern oder ungewöhnliche Zahlungsanweisungen eingehen, sollten diese über einen unabhängigen, bereits bekannten Kontaktweg bestätigt werden. Verlassen Sie sich nicht alleine auf Angaben in der erhaltenen Nachricht."
      ],
      [
        "Schulung und Reaktion verbinden",
        "Vereinbaren Sie, wer Meldungen bearbeitet, welche organisatorischen Schritte bei einem Verdacht notwendig sind und wie Mitarbeiter auf typische Warnsignale vorbereitet werden."
      ]
    ],
    "check": [
      "Gibt es einen unabhängigen Freigabeweg für Änderungen von Zahlungsdaten?",
      "Sind technische und organisatorische Maßnahmen abgestimmt?",
      "Sind Meldewege bekannt?"
    ],
    "service": "it-sicherheit",
    "offer": "microsoft-365-sicherheitscheck",
    "sources": []
  },
  {
    "slug": "zentral-verwaltete-netzwerke",
    "title": "Wann lohnt sich ein zentral verwaltetes Netzwerk?",
    "summary": "Wenn mehrere WLAN-Zugangspunkte, getrennte Gastnetze oder Standorte zu betreuen sind, kann eine gemeinsame Verwaltungsplattform die Übersicht erleichtern.",
    "sections": [
      [
        "Standort und Nutzung erfassen",
        "Ermitteln Sie, wo gearbeitet wird, welche Geräte verbunden sind und an welchen Stellen es Störungen gibt. Anforderungen an Kapazität und Abdeckung können je nach Arbeitsbereich unterschiedlich sein."
      ],
      [
        "Netzbereiche planen",
        "Trennen Sie Gäste und geeignete Gerätegruppen entsprechend dem betrieblichen Bedarf. Dokumentieren Sie, welche Verbindungen zwischen den Bereichen tatsächlich erforderlich sind."
      ],
      [
        "Verfügbarkeit und Betrieb klären",
        "Prüfen Sie zentrale Abhängigkeiten, geeignete Ausweichmöglichkeiten und die Zuständigkeiten für Wartung und Konfigurationssicherung. Eine endgültige Aussage zur Funkabdeckung erfordert eine geeignete Messung."
      ]
    ],
    "check": [
      "Sind die genutzten Standorte und Geräte erfasst?",
      "Sind benötigte Verbindungen nachvollziehbar?",
      "Sind Zuständigkeiten und notwendige Abnahmetests festgelegt?"
    ],
    "service": "it-infrastruktur",
    "offer": "netzwerk-wlan-analyse",
    "sources": []
  },
  {
    "slug": "ki-verantwortungsvoll-einfuehren",
    "title": "Wie führen wir KI verantwortungsvoll im Unternehmen ein?",
    "summary": "Beginnen Sie mit einer konkreten Aufgabe und einem überprüfbaren Ziel. Legen Sie vor dem Einsatz fest, welche Daten verarbeitet werden dürfen, wer Zugriff erhält und wie Ergebnisse kontrolliert werden.",
    "sections": [
      [
        "Anwendungsfall auswählen",
        "Beschreiben Sie einen wiederkehrenden Arbeitsablauf und sein gewünschtes Ergebnis. Vergleichen Sie auch einfachere Alternativen und halten Sie fest, welche Fehlerfolgen akzeptabel sind."
      ],
      [
        "Daten und Zugriffe klären",
        "Erfassen Sie freigegebene Datenquellen, beteiligte Anbieter, Berechtigungen und Vertragsgrundlagen. Vereinbaren Sie, welche Aktionen menschliche Zustimmung erfordern."
      ],
      [
        "Pilot und Bewertung planen",
        "Testen Sie mit einem abgegrenzten Anwendungsfall und geeigneten Beispielen. Prüfen Sie Antwortqualität, Fehler, Aufwand und Kosten. Dokumentieren Sie Änderungen und bekannte Grenzen, bevor Sie den Einsatz erweitern."
      ]
    ],
    "check": [
      "Sind Aufgabe und Erfolgskriterien überprüfbar?",
      "Sind Daten, Rechte und Verantwortlichkeiten geklärt?",
      "Gibt es einen Test- und Freigabeplan?"
    ],
    "service": "ki-automatisierung",
    "offer": "ki-potenzialanalyse",
    "sources": []
  }
];

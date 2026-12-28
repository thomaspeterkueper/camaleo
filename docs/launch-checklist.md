# Freigabecheckliste (P0)

- [ ] Unternehmensdaten und Ansprechpartner aus Bestand bestätigen.
- [x] Rechtsseiten /impressum und /datenschutz als Entwurf erstellen und von jeder Seite verlinken.
- [x] Telefon +49 69 96244850 und E-Mail info@camaleo.de vom Inhaber bestätigt (28.12.2026).
- [ ] P0: Inhaber bestätigt Anschrift, USt-ID, Rechtsform/Registerpflicht und Erklärung nach VSBG; ggf. § 18 Abs. 2 MStV für künftige redaktionelle Inhalte prüfen.
- [ ] P0: Datenschutz nach Art. 13 DSGVO anhand tatsächlicher Verarbeitung finalisieren: Vercel Pro-Vertragsgrundlage/AVV (Art. 28), Unterauftragsverarbeiter, Drittlandtransfer, tatsächliche Speicherfristen, E-Mail-Dienstleister, ggf. DSB, Cookies/Endgerätezugriffe nach § 25 TDDDG und Deployment Protection prüfen. Keine pauschale Übernahme von Enterprise-DPA oder Runtime-Log-Fristen.
- [ ] P0: Rechtstexte und technische Konfiguration fachlich freigeben, erst dann legalReviewed auf true setzen. Freigabestatus wird nur intern geführt; Rechtsseiten in der geschützten Vorschau zeigen keine Entwurfsmarkierungen. Noindex ist kein Zugriffsschutz. Bis dahin nur geschützte Vorschau; keine öffentliche Freigabe.
- [ ] Tatsächliche Leistungen und Partnerstatus zu Microsoft, Hornetsecurity, Placetel, NinjaOne und Ubiquiti bestätigen. Keine Herstellerlogos ohne Freigabe.
- [ ] Installations- und Lockfile-Erstellung, Dependency-Audit, Build, responsive und Tastaturtests, Linkcheck.
- [ ] Vercel-Preview zunächst geschützt; keine Produktionsdomain zuordnen.
- [x] Kontaktpfad auf bestätigte Telefonnummer und E-Mail umgestellt (Kontaktbereich auf jeder Seite, Menü).
- [ ] Vor dem Livegang Link „Bestehende Website“ im Fuß entfernen; kein Formular ohne Datenschutzkonzept.
- [ ] Abschnitt „Ihr Ansprechpartner“ auf der Startseite: Foto und Stichworte vom Inhaber stehen noch aus.
- [x] SEO/GEO: individuelle Metadaten, Canonical-Logik, JSON-LD, Sitemap, robots.txt, experimentelles llms.txt, FAQ und Wissen & Praxis vorbereitet.
- [ ] P0: Indexierung nur nach Rechtsfreigabe und expliziter Domainumstellung (legalReviewed=true, CAMALEO_PUBLIC_INDEXING=true, VERCEL_ENV=production). Vorschau bleibt gesperrt.
- [ ] Kanonische Domain www.camaleo.de, alte URLs/Weiterleitungen, Unternehmensangaben und regionales Tätigkeitsgebiet bestätigen; Live-URLs prüfen.
- [ ] Nach Go-live: Search Console und Bing Webmaster Tools verifizieren, Sitemap einreichen, Google-KI-Suche-Einstellungen prüfen, IndexNow optional aktivieren; keine Vorschau-URLs melden.
- [ ] DNS-Umschaltung, Zertifikat, Rollback und Monitoring separat freigeben.
- [ ] Fachartikel-Redaktionsprozess, Quellen-Review und Governance-Anbindung ergänzen.

- [x] Fünf Beratungsangebote und fünf Fachbeiträge als eigenständige Routen vorbereitet; zentrale Routenliste und lokale SEO/GEO-Prüfung ergänzt.
- [ ] Persönliche Autorenprofile und belegbare freigegebene Projektreferenzen ergänzen; tatsächlichen Einsatzradius und regionale Daten bestätigen.
- [ ] Browser-/Tastaturprüfung und reale Performance-Messung am integrierten Stand, alte URLs anhand der öffentlichen Website inventarisieren.

## Partnervermittlung (28.12.2026)
- [x] Partner-CTA für Placetel und Hornetsecurity, getrennt von neutralen Herstellerquellen; Kontakt über den vorhandenen Kontaktbereich. Silver-Partner-Status am 16.12.2026 vom Inhaber mitgeteilt; vor Livegang Aktualität nochmals bestätigen.
- [ ] Placetel: vom Inhaber den tatsächlich provisionsberechtigten, für die öffentliche Website freigegebenen persönlichen Link und die Programmbedingungen bestätigen lassen. Kein allgemeiner Herstellerlink als vermeintlicher Affiliate-Link.
- [ ] Hornetsecurity: Verfahren und Zuständigkeit für die Kundenvorregistrierung bestätigen; wenn nur im Partnerportal möglich, bleibt die Website bei der Kontakt-CTA. Nur einen ausdrücklich öffentlichen Kundenlink eintragen.
- [ ] Bei Freigabe ausschließlich bestätigte öffentliche URLs in `app/partner-offers.mjs` eintragen; Ziel/Weiterleitungen, Linkfunktion, sichtbare Vergütungshinweise, Partnerbedingungen, Datenschutz und mögliche Informationspflichten prüfen. Keine Portal-Logins, Zugangsdaten, Kundendaten, automatischen Registrierungen oder Tracking-Parameter selbst generieren. Externe Partner-Links tragen `rel="sponsored"`.

## Centersoftware-Anbindung (28.12.2026)
- [x] CES-SALES-0001 als [CES-Auftrag #16](https://github.com/thomaspeterkueper/centersoftware/issues/16) und [Draft-PR #17](https://github.com/thomaspeterkueper/centersoftware/pull/17) angelegt. Spiegel des öffentlichen, datensparsamen Herkunftskontextes in `docs/contracts/camaleo-website-intake-v1.json`; lokale Prüfung des Katalogs gegen die Website-Routen.
- [ ] Vertrag und Version in beiden Repositories gemeinsam reviewen. Erst autorisierte interne Lead-Erfassung (CES); danach separater abgesicherter Intake mit serverseitig bestimmtem Center, Validierung, Missbrauchs-/Replay-Schutz, Datenschutzfreigabe und expliziter Aktivierung. Keine personenbezogenen Daten in Kontext-URLs, Tracking, direkter Datenbankzugriff oder öffentliches CES-Dashboard.
- [ ] Externe Partnerregistrierung sowie tatsächlich bestätigte Provisionen nur auf Grundlage geprüfter Partnerprozesse und Nachweise erfassen; eine Linkbetätigung ist keine Vermittlung. Bestehende Kontakt-CTA unverändert, bis der neue Prozess funktionsfähig und freigegeben ist.

## CES-Ticketanbindung – zukünftiger Ausbau (28.12.2026)
- [x] [CES-TICKET-0001 #18](https://github.com/thomaspeterkueper/centersoftware/issues/18) erfasst, CES-Architekturentwurf in [PR #17](https://github.com/thomaspeterkueper/centersoftware/pull/17).
- [ ] Eigenständiger, freigegebener Website-Pfad „Support / Störung melden“ zum CES-Service-Desk-Pool. Beratungsanfragen bleiben im Lead-Prozess, erforderliche Arbeit wird in CES als verknüpftes Ticket verwaltet. Kein zweites Ticket-/Kundensystem.
- [ ] Erst nach internem Ticket-Core, Autorisierung, Datenschutz- und Prozessfreigabe öffentlichen Intake aktivieren: minimierte Angaben, Anti-Spam/Replay/Idempotenz, kein Browser-Center, kein direkter Datenbankzugriff, kein PII/Secret in URL/Logs, keine Anlagen im MVP; keine Erfolgsmeldung ohne Ticketanlage. Aktueller Kontaktpfad bleibt unverändert.
- [ ] Später authentifiziertes Kundenportal mit freigegebenen eigenen Tickets und Antworten, keine öffentlich erratbare Statusabfrage oder internen Ticketkommentare. Ggf. vertragliche SLA/Supportzeiten durch Inhaber bestätigen; keine ungeprüften Zusagen.

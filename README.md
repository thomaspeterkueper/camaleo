# CAMALEO – MenschenMedienComputer

Relaunch von https://www.camaleo.de/. Deutschsprachige B2B-Website für IT-Beratung und digitale Lösungen. Neun Leistungsbereiche und separat zugeordnete Technologien (Microsoft 365, Hornetsecurity, Placetel, NinjaOne, Ubiquiti UniFi).

## Lokal
Node.js 22 oder neuer. `npm install`, `npm run dev`, `npm run build`.
Next.js App Router, statische Inhalte, keine Datenbank erforderlich.

## Freigabe
Die bestehende Website bleibt bis zur ausdrücklichen Freigabe unverändert. Kein DNS-Wechsel. Vorschau ist noindex; vor Veröffentlichung Impressum, Datenschutz, Kontaktdaten, tatsächliches Leistungsangebot, Markenrechte, Abhängigkeiten und Build prüfen. Keine unbestätigten Partnerstatus oder Logos. Kein Tracking, keine eingebetteten Drittanbieter und kein Kontaktformular im ersten Stand.

Leistungsbereiche zentral in app/areas.js, Produktinhalte in app/services.js; Quellenstand 15.12.2026. Änderungen per Review. Lockfile nach geprüfter Installation committen; keine Produktion ohne reproduzierbaren Build.

SEO/GEO: siehe docs/seo-geo.md. Suchindexierung erfordert gleichzeitig Rechtsfreigabe, Produktionsumgebung und explizite Aktivierung.

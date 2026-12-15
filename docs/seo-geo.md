# CAMALEO – SEO/GEO-Standard (15.12.2026)

## Ziele
Organisch auffindbare, nachvollziehbare Inhalte für Menschen, klassische Suchmaschinen und KI-gestützte Suche. Keine Ranking- oder Zitiergarantien, kein Tracking, keine externen Skripte und keine Keyword-Spam-Seiten. Dieser Standard kann auf andere KUEPER-Webprojekte übertragen werden.

## Technische Umsetzung
- Statisch gerenderte deutsche Inhalte mit individuellen Titeln und Beschreibungen; Canonical und Open Graph auf bestätigte Zieldomain nach Freigabe.
- JSON-LD: Organization, WebSite, Service und BreadcrumbList, ausschließlich anhand sichtbarer Inhalte. Kein erfundener Partnerstatus, keine Bewertungen, Preise oder unbestätigten Adressen. Region und Kontaktangaben erst nach Bestätigung ergänzen.
- Sitemap aus den tatsächlichen Routen; keine fiktiven Änderungsdaten. Vor Freigabe leer, robots.txt sperrt alle Crawler, Metadaten bleiben noindex/nofollow.
- Experimentelles llms.txt aus Leistungs- und Technologie-Daten, erst nach Freigabe abrufbar. Google verwendet diese Datei nicht. Keine Abhängigkeit von hypothetischer Unterstützung.
- Nach Freigabe Suche zulassen (u.a. Googlebot, bingbot, OAI-SearchBot); GPTBot, Google-Extended und ClaudeBot vorsorglich blockieren, bis eine andere Entscheidung zu Trainingsnutzung getroffen wird. Crawling-Steuerung ist keine technische Zugriffssperre oder Garantie gegen Nutzung.
- FAQ als sichtbare hilfreiche Inhalte, keine FAQ-Rich-Result-Erwartung. Wissen & Praxis mit fünf ersten kompakten Ratgebern, keine erfundenen Referenzkunden.

## Freigabe
1. Rechtliche und betriebliche Freigabe, Impressumsdaten, tatsächliches Tätigkeitsgebiet und kanonischen Host bestätigen; alte URLs und Redirects prüfen.
2. In geschützter Vorschau Inhalte, Darstellung, Metadaten und Links prüfen. Noindex/robots.txt sind kein Zugangsschutz; Vercel Authentication separat sicherstellen.
3. Erst bei genehmigter Domainumstellung legalReviewed in app/legal-data.js auf true und CAMALEO_PUBLIC_INDEXING=true ausschließlich im Vercel-Produktionsenvironment setzen, neu bauen. VERCEL_ENV muss production sein. Alle drei Bedingungen sind erforderlich.
4. Live-URLs, Canonicals, strukturierte Daten, robots.txt, Sitemap und llms.txt kontrollieren; Schema Markup Validator und Google URL-Prüfung nutzen. Vorschau darf weiterhin nicht indexierbar sein.
5. Search Console und Bing Webmaster Tools verifizieren (vorzugsweise DNS; keine zusätzlichen Tracking-Skripte), Sitemap einreichen. Google-Einstellungen für generative Suchfunktionen prüfen. IndexNow bei Bedarf nach Freigabe mit Domain-Schlüssel konfigurieren; keine Vorschau-URLs einreichen.
6. Suchanfragen, Impressionen, Indexierungsfehler und freiwillig gemeldete Kundenzugänge regelmäßig bewerten. Keine Behauptung über konkrete Rankings oder KI-Zitate ohne Messung.

## Redaktion
Je Seite klare Frage, direkte Antwort, nachvollziehbare Handlungsschritte und intern verknüpfte Leistungen. Eigene Praxisbeispiele nur bei belegbarer Erfahrung, mit erforderlicher Freigabe/Anonymisierung. Herstellerfunktionen anhand primärer Quellen und Lizenzgrenzen prüfen. Keine massenhafte KI-Textproduktion. Autoren und Prüfdatum bei ausführlichen Artikeln nach tatsächlicher fachlicher Prüfung ergänzen. Regionalinformationen und Unternehmensprofile konsistent halten, wenn bestätigt.

## Quellen
- Google: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide?hl=de
- OpenAI: https://developers.openai.com/api/docs/bots
- Next.js: https://nextjs.org/docs/app/api-reference/file-conventions/metadata
- Next.js JSON-LD: https://nextjs.org/docs/app/guides/json-ld
- Bing: https://www.bing.com/webmasters/help/indexnow-0z209wby

Google Search Console, Bing Webmaster Tools, IndexNow, reale öffentliche Domain, regionale Unternehmensdaten und Live-Validierung sind noch offen. Keine externe Anmeldung oder Veröffentlichung im Rahmen dieser Änderung.

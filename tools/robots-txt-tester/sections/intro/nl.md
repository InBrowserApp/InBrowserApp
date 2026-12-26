## Kan Googlebot deze URL crawlen?

Plak de regels uit de `/robots.txt` van de site, voer een volledige URL of een pad zoals `/shop/item` in en kies een crawlernaam. Het resultaat wordt tijdens het bewerken bijgewerkt. Het regelnummer geeft aan welke regel de beslissing bepaalt. Maak een nieuw bestand met de [robots.txt-generator](../robots-txt-generator/).

De tester past de opgegeven regels toe op het pad en de querystring. Fragmenten zoals `#reviews` worden genegeerd. De tester neemt geen contact op met de site, controleert geen HTTP-antwoorden en gaat niet na of het bestand bij deze host hoort. In productie moeten het schema, de host en de poort overeenkomen.

## Welke regel geldt?

De tester combineert groepen met hetzelfde user-agent-token zonder onderscheid tussen hoofdletters en kleine letters. De `*`-groep wordt alleen gebruikt als er geen exacte groep is. Test een producttoken zoals `Googlebot` of `Bingbot`, niet de volledige user-agentstring van een browser. Afzonderlijke crawlers kunnen aliassen of andere terugvalgroepen gebruiken.

Paden zijn hoofdlettergevoelig. Het langste overeenkomende patroon wint; bij gelijke lengte wint `Allow`. Zo blokkeert `Disallow: /shop/` het pad `/shop/item`, maar laat `Allow: /shop/public/` een crawler `/shop/public/catalog` bezoeken. Een lege `Disallow:` legt geen beperking op.

Een sterretje staat voor nul of meer tekens. Een dollarteken aan het einde markeert het einde. Daarom blokkeert `Disallow: /*.pdf$` wel `/guide.pdf`, maar komt het niet overeen met `/guide.pdf?v=2`. De tester accepteert maximaal 500 KiB en beoordeelt `User-agent`, `Allow` en `Disallow`. Andere velden zoals `Sitemap` bepalen de toegang voor crawlers niet.

## Kan een geblokkeerde pagina toch in zoekresultaten verschijnen?

Ja. Zoekmachines kunnen de URL via links vinden. Een crawler die door robots.txt wordt geblokkeerd, kan de `noindex`-instructie van een pagina doorgaans niet lezen. Gebruik authenticatie voor privé-inhoud. Zie [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) en [voorbeelden van Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) voor de regels.

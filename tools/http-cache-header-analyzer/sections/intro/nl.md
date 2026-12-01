## HTTP-cacheheaders analyseren

Kopieer de responsheaders van een verzoek via het tabblad Netwerk in de ontwikkelaarstools van je browser. Je kunt ook de uitvoer van `curl -I` gebruiken voor een endpoint dat HEAD en GET op dezelfde manier afhandelt. Plak één header per regel. De HTTP-statusregel is optioneel. Als de tekst meerdere opeenvolgende HTTP-responsen bevat, gebruikt de analyzer de laatste. Je browser verwerkt de tekst lokaal.

## De cacheduur van browsers en CDN’s vergelijken

Bij `Cache-Control: public, max-age=300, s-maxage=3600` blijft de respons voor de browser vijf minuten geldig. Voor een gedeelde cache, zoals een CDN of proxy, is dat één uur, omdat `s-maxage` daar voorrang heeft. Als geen van beide richtlijnen van toepassing is, berekent de analyzer het verschil tussen `Expires` en `Date` als die waarden beschikbaar zijn.

De geldigheidsduur begint wanneer de oorspronkelijke server de respons aanmaakt. Tegen de tijd dat de respons je bereikt, kan een deel van die tijd al verstreken zijn. In `Age` staat hoe oud de respons volgens een cache eerder in de keten is. De headers beschrijven het cachebeleid. In de responsheaders of logboeken van je CDN zie je of de cache de respons daadwerkelijk kon leveren. Ook de verzoekmethode, responsstatus, autorisatie en CDN-configuratie kunnen bepalen of de respons wordt opgeslagen.

## Opslag en hervalidatie begrijpen

`no-store` geeft caches de opdracht de respons niet op te slaan. `private` staat alleen opslag in de eigen cache van de gebruiker toe. `no-cache` vereist een controle vóór hergebruik. Een cache kan daarvoor `ETag` of `Last-Modified` gebruiken in een voorwaardelijk verzoek. Als de inhoud gelijk is gebleven, kan de server `304 Not Modified` terugsturen. Als `private` of `no-cache` veldnamen tussen aanhalingstekens bevat, kunnen caches die deze vorm ondersteunen de genoemde velden weglaten. De analyzer beschrijft de respons inclusief alle velden.

`Vary` geeft aan welke verzoekheaders verschillende versies van een respons onderscheiden. Met `Vary: Accept-Encoding` houdt de cache bijvoorbeeld versies uit elkaar op basis van de coderingen die de client accepteert. Met `Vary: *` kan de cache de opgeslagen respons nooit selecteren op basis van de headerwaarden van een volgend verzoek. Zie [de MDN-handleiding voor HTTP-caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) en [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).

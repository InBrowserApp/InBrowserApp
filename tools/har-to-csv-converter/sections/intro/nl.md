## Een HAR-bestand openen in Excel of Google Sheets

Open het netwerkpaneel in de ontwikkelaarstools van je browser. Laad de pagina opnieuw of herhaal de actie die je wilt meten en exporteer de opname als HAR-bestand. Gebruik de opgeschoonde export als die beschikbaar is. Zet het bestand hier neer, controleer het voorbeeld en download de CSV in UTF-8. Kies bij het importeren in een spreadsheet de komma als scheidingsteken.

Een HAR-bestand (HTTP Archive) slaat netwerkverzoeken op als geneste JSON. Elk item in `log.entries` wordt een CSV-rij in de oorspronkelijke volgorde. Herhaalde verzoeken en omleidingen blijven gescheiden. De limieten zijn 20 MiB en 20000 verzoeken.

## Trage of grote verzoeken vinden

Sorteer `duration_ms` van hoog naar laag om de traagste verzoeken te vinden. Vergelijk het dataverkeer door de beschikbare waarden van `transfer_bytes` per `host` op te tellen. Als een verzoek bijvoorbeeld 850 ms duurde en `wait_ms` 700 was, ging de meeste tijd op aan het wachten tot het antwoord begon.

- **Tijdmeting**. De fasekolommen gebruiken milliseconden. De TLS-tijd in `ssl_ms` is inbegrepen in `connect_ms`. Als je beide optelt, tel je die tijd dubbel. Verzoeken kunnen overlappen, waardoor de som van hun duur de laadtijd kan overschatten.
- **Grootte**. `body_bytes` meet de opgenomen antwoordinhoud en `content_bytes` de gedecodeerde grootte. `transfer_bytes` is beschikbaar als de browser `_transferSize` heeft vastgelegd. Ontbrekende metingen en negatieve plaatsaanduidingen blijven leeg. Nul blijft nul.
- **Status**. Een status van 0 betekent dat geen HTTP-antwoordstatus is vastgelegd. Gebruik de [HAR-netwerkanalysator](../har-analyzer/) om een verzoek in het watervaldiagram te bekijken.

## Wat de CSV weglaat

De export laat headers, cookies, verzoek- en antwoordinhoud, URL-inloggegevens, querystrings en fragmenten weg. Host en pad worden alleen ingevuld voor geldige HTTP- en HTTPS-URL’s. Paden kunnen nog steeds namen of account-ID’s bevatten. Controleer de CSV voordat je die deelt. Een apostrof aan het begin beschermt tekst die spreadsheetsoftware als formule kan interpreteren.

Gebruik [HAR-bestanden opschonen](../har-sanitizer/) om een opname in HAR-formaat te delen. Gebruik [HAR-bestanden vergelijken](../har-compare/) om twee paginaladingen te vergelijken.

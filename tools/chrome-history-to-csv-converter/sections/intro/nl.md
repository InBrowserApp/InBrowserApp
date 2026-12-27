## Chrome-geschiedenis exporteren naar CSV

Selecteer Chrome in Google Takeout en neem geschiedenis mee. Download en pak het archief uit en kies vervolgens de geschiedenis-JSON in de Chrome-map. Die heet vaak `History.json`. De converter zoekt de array `Browser History`, dus de bestandsnaam kan verschillen. Hij leest geen ZIP, Chrome-profielbestanden of export van Google Mijn activiteit.

Controleer de voorvertoning en download de CSV. Elk bezoek krijgt één rij in de oorspronkelijke volgorde; herhaalde bezoeken blijven apart. Groepeer in Excel of een ander spreadsheet op `hostname` om bezoeken te tellen of sorteer op `visited_utc` om een tijdlijn te reconstrueren. Bezoeken meten niet de tijd die op een pagina is doorgebracht.

## Wat betekenen de kolommen?

- `visited_utc` zet `time_usec` om uit microseconden sinds het Unix-tijdperk. Zo wordt `1704067200123456` omgezet naar `2024-01-01T00:00:00.123456Z`. Importeer beide kolommen als tekst om alle cijfers in Excel te behouden.
- `hostname` behoudt subdomeinen. Voor `https://docs.example.org/guide` is dat `docs.example.org`. Adressen zonder herkenbare host laten de cel leeg en tellen niet mee als unieke hostnamen.
- `title` en `url` identificeren de pagina. `page_transition` beschrijft hoe Chrome het bezoek registreerde, zoals `LINK` of `TYPED`. Ontbrekende titels en overgangen blijven leeg.

## Is browsegeschiedenis privé?

De verwerking gebeurt lokaal. De converter haalt nooit pagina’s of favicons op en laat client-ID’s weg. De UTF-8-CSV gebruikt komma’s en plaatst een apostrof vóór tekst die op een formule kan lijken. Controleer volledige URL’s en titels voordat je deelt: ze kunnen zoektermen, privélinks of accountgegevens bevatten.

Gebruik voor opgeslagen favorieten [Bladwijzers naar CSV](/nl/tools/bookmarks-to-csv-converter/). Open het resultaat in de [CSV-editor](/nl/tools/csv-editor/) om rijen vóór het delen te filteren.

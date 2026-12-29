## Browsergeschiedenis exporteren naar CSV

Gebruik een kopie van je eigen desktopbrowserprofiel. Zoek eerst de profielmap en sluit de browser volledig voordat je de database kopieert. Recente bezoeken kunnen anders in een apart write-ahead-log blijven staan. Open deze tool opnieuw en kies de kopie.

- **Chrome of Edge** — Zoek Profile Path op `chrome://version` of `edge://version`. Kopieer het bestand `History` zonder extensie uit die map.
- **Firefox** — Open `about:support` en zoek de profielmap. Kopieer `places.sqlite`. Alleen bezoeken worden geëxporteerd, geen bladwijzers.

Gebruik voor Google Takeout JSON [Chrome-geschiedenis naar CSV](../chrome-history-to-csv-converter/). Gebruik voor een HTML-export van bladwijzers [Bladwijzers naar CSV](../bookmarks-to-csv-converter/).

## Wat stelt een rij voor?

Elk vastgelegd bezoek krijgt één rij, nieuwste eerst. Twee bezoeken aan dezelfde pagina geven twee rijen. De titel komt uit het paginarecord en kan sinds het bezoek zijn gewijzigd. Een bezoek geeft aan wanneer de pagina is geopend, niet hoe lang je er was.

De converter houdt rekening met de verschillende startdatums van Chromium en Firefox. `visited_utc` kan bijvoorbeeld `2024-01-01T00:00:00.123456Z` bevatten. Importeer die kolom als tekst in Excel om alle zes decimalen te behouden. Groepeer op `hostname` om bezoeken per host te tellen.

## Voordat je de CSV deelt

De database blijft in deze browser. De CSV bevat volledige adressen met mogelijk zoektermen, privélinks of accountgegevens. Controleer `url` en `title` in de [CSV-editor](../csv-editor/) voordat je deelt. Tekst die als spreadsheetformule kan worden opgevat krijgt een apostrof ervoor.

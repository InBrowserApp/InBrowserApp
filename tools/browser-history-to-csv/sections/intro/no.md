## Eksporter nettleserhistorikk til CSV

Bruk en kopi av din egen nettleserprofil på datamaskinen. Finn profilmappen først og avslutt nettleseren helt før du kopierer databasen. Nylige besøk kan ellers ligge i en separat write-ahead-logg. Åpne verktøyet igjen og velg kopien.

- **Chrome eller Edge** — Finn Profile Path på `chrome://version` eller `edge://version`. Kopier filen `History` uten filendelse fra mappen.
- **Firefox** — Åpne `about:support` og finn profilmappen. Kopier `places.sqlite`. Bare besøk eksporteres, ikke bokmerker.

For Google Takeout JSON, bruk [Konverter Chrome-logg til CSV](../chrome-history-to-csv-converter/). For bokmerker eksportert som HTML, bruk [Bokmerker til CSV](../bookmarks-to-csv-converter/).

## Hva betyr en rad?

Hvert registrerte besøk får én rad, nyeste først. To besøk på samme side gir to rader. Tittelen kommer fra sideoppføringen og kan ha endret seg siden besøket. Et besøk viser når siden ble åpnet, ikke hvor lenge du var der.

Konvertereren tar hensyn til ulike startdatoer i Chromium og Firefox. `visited_utc` kan for eksempel være `2024-01-01T00:00:00.123456Z`. Importer kolonnen som tekst i Excel for å beholde alle seks desimalene. Grupper etter `hostname` for å telle besøk per vert.

## Før du deler CSV-filen

Databasen blir i nettleseren. CSV-filen inneholder fullstendige adresser som kan inneholde søkeord, private lenker eller kontoopplysninger. Kontroller `url` og `title` i [CSV-redigereren](../csv-editor/) før deling. Tekst som kan tolkes som en regnearkformel får en apostrof foran.

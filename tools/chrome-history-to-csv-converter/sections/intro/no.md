## Eksporter Chrome-logg til CSV

Velg Chrome og ta med loggen i Google Takeout. Last ned og pakk ut arkivet, og velg loggens JSON-fil i Chrome-mappen. Den heter ofte `History.json`, men konvertereren ser etter `Browser History`-matrisen, så filnavnet kan variere. Den kan ikke lese ZIP, en Chrome-profildatabase eller en eksport fra Google Min aktivitet.

Kontroller forhåndsvisningen og last ned CSV-filen. Hvert besøk blir én rad i opprinnelig rekkefølge. Gjentatte besøk beholdes separat. I Excel eller et annet regneark kan du gruppere etter `hostname` for å telle besøk eller sortere etter `visited_utc` for å lage en tidslinje. Besøk måler ikke tiden brukt på en side.

## Hva betyr kolonnene?

- `visited_utc` konverterer `time_usec` fra mikrosekunder siden Unix-epoken. For eksempel blir `1704067200123456` til `2024-01-01T00:00:00.123456Z`. Importer begge kolonnene som tekst for å beholde alle sifrene i Excel.
- `hostname` beholder underdomener. For `https://docs.example.org/guide` er verdien `docs.example.org`. Adresser uten gjenkjennelig vert står tomme og telles ikke blant unike vertsnavn.
- `title` og `url` identifiserer siden. `page_transition` beskriver hvordan Chrome registrerte besøket, for eksempel `LINK` eller `TYPED`. Manglende titler og overganger står tomme.

## Er nettleserloggen privat?

Behandlingen skjer lokalt. Konvertereren henter aldri sider eller favikoner og utelater klient-ID-er. UTF-8-CSV bruker komma og setter apostrof foran tekst som kan ligne en formel. Kontroller fullstendige URL-er og titler før deling; de kan inneholde søkeord, private dokumentlenker eller kontodetaljer.

For lagrede favoritter, bruk [Bokmerker til CSV](/no/tools/bookmarks-to-csv-converter/). For å filtrere rader før deling, åpne resultatet i [CSV-redigereren](/no/tools/csv-editor/).

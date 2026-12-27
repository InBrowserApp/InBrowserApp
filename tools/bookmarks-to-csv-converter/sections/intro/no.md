## Slik eksporterer du bokmerker til et regneark

Åpne bokmerkebehandleren i Chrome og velg **Eksporter bokmerker** i menyen. Åpne Favoritter i Edge og velg **Eksporter favoritter**. Åpne bokmerkebiblioteket i Firefox og bruk **Importer og sikkerhetskopier** for å eksportere bokmerker til HTML. Velg HTML, ikke en JSON-sikkerhetskopi fra Firefox.

Slipp UTF-8-HTML-filen her, kontroller forhåndsvisningen og last ned CSV-filen. Åpne den i Excel, Numbers eller Google Regneark for å sortere etter mappe eller finne gjentatte URL-er. Konvertereren leser filen lokalt uten å besøke lagrede sider eller laste ikoner. CSV-filen kan inneholde private lenker, så kontroller den før du deler den.

## Hva inneholder CSV-filen?

Hvert nettbokmerke får én rad i opprinnelig rekkefølge. Kolonneoverskriftene er `URL`, `Title`, `Folder` og `AddedUTC`. Et bokmerke i mappen Standarder inni Arbeid får for eksempel banen `Arbeid/Standarder`. Lenker på toppnivå har tom mappe. Gjentatte adresser beholdes selv om titlene er like.

I mappenavn blir `/` til `~1` og `~` til `~0`. Bokmerkegeneratoren bruker den ekstra kolonnen `FolderEncoding` til å gjenopprette tegnene.

Konvertereren leser `ADD_DATE` som Unix-sekunder og skriver et UTC-tidsstempel når det finnes. Manglende datoer står tomme. Titler og baner som kan starte regnearkformler får en innledende apostrof.

## Hvilke oppføringer hoppes over?

Konvertereren godtar HTTP- og HTTPS-lenker uten innebygde påloggingsopplysninger. Bokmerkeprogrammer, lokale filer og nettleserens innstillingssider hoppes over. Tomme mapper og skilletegn lager ingen rader. Filgrensen er 20 MiB. Store eksporter med lange gjentatte baner kan også overstige utgangsgrensen.

For å lage en importfil etter at du har redigert regnearket, bruk [HTML-generatoren for bokmerker](/no/tools/bookmarks-html-generator/). For å samle lenker fra en vanlig nettside, bruk [HTML-lenkeuttrekkeren](/no/tools/html-link-extractor/).

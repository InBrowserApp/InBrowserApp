## Gjør en URL-liste om til bokmerker

Lim inn én fullstendig nettadresse per linje, eller åpne en TXT-, CSV- eller TSV-fil i UTF-8. I en enkel liste brukes hver URL som bokmerketittel. For å gi lenkene navn og organisere dem i mapper kan du kopiere en tabell fra Excel eller Google Sheets, inkludert overskriftsraden.

### Gjør CSV om til bokmerker med mapper

Bruk kolonnenavnene `URL`, `Title` og `Folder` i valgfri rekkefølge. Bare `URL` er påkrevd. Skill kolonnene med komma, semikolon eller tabulator. I en kommaseparert fil må en tittel som inneholder komma, stå i doble anførselstegn.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Dette lager en Work-mappe med News og en Reading-undermappe med guiden. Bruk `/` mellom mappenavn, med opptil 20 nivåer. La mappen stå tom for et bokmerke på øverste nivå. Like stier deler mappe. Gjentatte URL-er beholdes slik at samme ressurs kan finnes i flere mapper.

### Importer den nedlastede HTML-filen

Kontroller eventuelle poster som ble hoppet over, før du laster ned `bookmarks.html`. Bare fullstendige HTTP- og HTTPS-adresser uten innebygde innloggingsopplysninger godtas. Forhåndsvisningen viser opptil 50 bokmerker. Nedlastingen inneholder alle godkjente bokmerker i Netscape Bookmarks HTML-format.

Åpne bokmerke- eller favorittbehandleren i Chrome eller Edge på en datamaskin, og velg import fra HTML-fil. I Firefox åpner du bokmerkebehandling, deretter import og sikkerhetskopiering og import av bokmerker fra HTML. Importerer du på nytt, kan det oppstå duplikater.

For å samle adresser fra notater kan du [hente URL-er fra tekst](/no/tools/url-extractor/). Kontroller regnearket før import i [CSV-redigereren](/no/tools/csv-editor/).

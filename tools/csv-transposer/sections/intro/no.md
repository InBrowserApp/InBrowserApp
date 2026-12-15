## Slik transponerer du en CSV-fil eller et regneark

Når du åpner en CSV- eller TSV-fil, transponeres tabellen med en gang. Du kan også lime inn celler du har kopiert fra Excel eller Google Regneark, og velge **Transponer tabell**. Den første raden blir til den første kolonnen. En liste i én kolonne blir til én rad. Verdiene beholder rekkefølgen, og originalfilen blir på enheten din.

Denne salgsrapporten har tre rader og fire kolonner.

```csv
Produkt,januar,februar,mars
Te,18,21,16
Kaffe,24,19,25
```

Etter transponeringen har hver måned sin egen rad. Tabellen har nå fire rader og tre kolonner.

```csv
Produkt,Te,Kaffe
januar,18,24
februar,21,19
mars,16,25
```

## Hva skjer med overskrifter, anførselstegn og manglende celler?

Alle cellene på samme rad havner i samme kolonne, også overskrifter og verdier som forekommer flere ganger. Hvis et felt står i anførselstegn, beholdes skilletegn og linjeskift i samme celle. To doble anførselstegn på rad i feltet leses som ett anførselstegn. Korte rader fylles ut med tomme celler på høyre side slik at de blir like lange som den lengste raden. Tabellen kan inneholde opptil én million celler, inkludert de tomme cellene.

Hvis antallet kolonner i forhåndsvisningen er feil, kan du velge skilletegn selv. Du kan velge mellom komma, tabulator, semikolon og loddrett strek. Velg **Tabulator** for et celleområde du har kopiert fra et regneark. Du kan åpne filer i UTF-8 eller i UTF-16 med markør for byterekkefølge (BOM). Bruk [CSV-redigerer](/no/tools/csv-editor/) hvis du vil filtrere rader eller flytte enkeltkolonner først.

## Kopier tabellen eller last ned en fil

Når du velger **Kopier tabell**, skilles cellene på utklippstavlen med tabulatorer slik at du kan lime dem inn i et regneark. Ved kopiering settes det inn en apostrof foran koder som `00123` og verdier som begynner med `=`, `+`, `-` eller `@`. Da behandler regnearket verdiene som tekst.

Last ned filen med skilletegn for å beholde de opprinnelige feltverdiene, inkludert innledende nuller. Når du åpner filen, kan regnearkprogrammet tolke enkelte verdier som datoer, tall eller formler. Importer data fra kilder du ikke stoler på, som tekst. Hvis du vil lage en Excel-arbeidsbok, åpner du den nedlastede filen i [CSV / TSV til XLSX-konverterer](/no/tools/csv-to-xlsx-converter/).

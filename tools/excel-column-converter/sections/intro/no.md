## Konverter Excel-kolonnebokstaver og -numre

Skriv inn en kolonnebetegnelse som `AA`, et nummer som `27` eller en cellereferanse som `$AA$12`. Alle tre angir samme kolonne. Lim inn flere oppføringer for å konvertere dem i rekkefølge. Kopier resultatet du trenger for å lime inn én verdi per rad i et regneark.

For eksempel gir `Z AA 52 $BC$7` bokstavene **Z, AA, AZ, BC** og kolonnenumrene **26, 27, 52, 55**. Konvertereren beholder duplikater og ignorerer raden når kolonnen beregnes. Bruk enkeltreferanser uten arknavn eller områder.

## Hvorfor kommer AA etter Z?

Excel gir A til Z verdiene 1 til 26. Hver posisjon til venstre er verdt 26 ganger så mye. For eksempel er `BC = 2 × 26 + 3 = 55`. For å konvertere et nummer tilbake trekker du fra én før du beregner resten modulo 26. Da står rest null for A.

Moderne Excel-regneark går fra **A til XFD** (1 til 16384) og har opptil 1048576 rader. I Excel returnerer `=KOLONNE(BC7)` verdien 55.

## Kolonnenumre og nullbaserte indekser

Excel teller den første kolonnen som 1. Mange programmeringsspråk teller det første elementet i en array som 0, så BC tilsvarer indeks 54 i en rad som begynner på A. For et utvalg som begynner senere, trekker du i stedet fra nummeret til utvalgets første kolonne.

Bruk [Excel-viseren](/tools/xlsx-viewer/) til å kontrollere en arbeidsbok eller [CSV-redigereren](/tools/csv-editor/) til å se på rekkefølgen av felt i en datafil.

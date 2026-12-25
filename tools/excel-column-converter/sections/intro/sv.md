## Omvandla Excel-kolumnbokstäver och nummer

Ange en kolumnbeteckning som `AA`, ett nummer som `27` eller en cellreferens som `$AA$12`. Alla tre anger samma kolumn. Klistra in flera poster för att omvandla dem i ordning. Kopiera önskat resultat för att klistra in ett värde per rad i ett kalkylblad.

Till exempel ger `Z AA 52 $BC$7` bokstäverna **Z, AA, AZ, BC** och kolumnnumren **26, 27, 52, 55**. Omvandlaren behåller dubbletter och ignorerar raden när kolumnen beräknas. Använd enskilda referenser utan bladnamn eller områden.

## Varför kommer AA efter Z?

Excel tilldelar A till Z värdena 1 till 26. Varje position till vänster är värd 26 gånger mer. Till exempel är `BC = 2 × 26 + 3 = 55`. För att omvandla ett nummer tillbaka, dra bort ett innan du beräknar resten modulo 26. Då står resten noll för A.

Moderna Excel-kalkylblad sträcker sig från **A till XFD** (1 till 16384) och har upp till 1048576 rader. I Excel returnerar `=KOLUMN(BC7)` 55.

## Kolumnnummer och nollbaserade index

Excel räknar den första kolumnen som 1. Många programmeringsspråk räknar det första elementet i en array som 0, så BC motsvarar index 54 i en rad som börjar vid A. För en markering som börjar senare drar du i stället bort numret på markeringens första kolumn.

Använd [Excel-visaren](/tools/xlsx-viewer/) för att kontrollera en arbetsbok eller [CSV-redigeraren](/tools/csv-editor/) för att granska fältordningen i en datafil.

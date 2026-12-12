## Del en CSV-fil etter størrelse eller antall rader

Velg **Filstørrelse** når et opplastingsskjema begrenser størrelsen på hver CSV-fil. Velg **Antall rader** når importverktøyet begrenser antall poster. Velg **Del CSV**, last ned ZIP-filen og pakk ut de nummererte filene før du importerer dem i rekkefølge.

## Del en CSV i filer på høyst 5 MB

Sett **Maksimal størrelse per CSV** til `5` og velg **MB**. Hver utpakkede fil kan inneholde opptil 5 000 000 byte. For en grense på 500 KB velger du **KB** og skriver inn `500`. Én KB er 1 000 byte. Grensen gjelder hver CSV før komprimering, så ZIP-filen kan være større eller mindre.

Hver del inneholder overskriftsraden. Verktøyet teller de faktiske kodede bytene, inkludert anførselstegn, linjeavslutninger, eventuell byteordremarkering og eventuell skilletegninstruksjon. Hvis neste post vil overstige grensen, starter en ny fil. Et langt notat kan føre til at én del inneholder færre rader enn en annen. Hvis en post og overskriftsraden ikke får plass i en tom del, oppgir meldingen dataraden og antall byte som trengs. Øk grensen eller rediger raden før du prøver igjen.

## Eksempel med 2 500 datarader

Sett grensen til 1 000 for å dele `orders.csv` i `orders-part-1.csv`, `orders-part-2.csv` og `orders-part-3.csv`. Filene inneholder henholdsvis 1 000, 1 000 og 500 datarader. Hver fil inneholder også den opprinnelige overskriftsraden, slik at den kan importeres separat. Hvis importverktøyet teller med overskriftsraden, trekker du én fra grensen før du deler filen.

## Overskriftsrader, celler med flere linjer og filformater

Den første posten i CSV-filen brukes som overskriftsrad. Tomme linjer og linjeskift i felt med anførselstegn tolkes etter CSV-reglene. En leveringsadresse eller et notat over flere linjer i én celle med anførselstegn blir værende på samme datarad. Verdier som `00123` beholdes som tekst, selv om et regneark senere viser dem som tall.

Verktøyet beholder filens skilletegn og koding. Du kan bruke UTF-8-filer med eller uten markør for byterekkefølge (BOM). UTF-16-filer må ha en slik markør. CSV-filene og ZIP-arkivet behandles i nettleseren. Bruk [CSV-redigerer](../csv-editor/) til å kontrollere kolonneoverskrifter eller redigere en lang post. For å sette delene sammen igjen bruker du [Slå sammen CSV-filer](../merge-csv-files/) og beholder filene i nummerrekkefølge.

## Del en CSV-fil etter antall rader

Bruk verktøyet når en import har en grense for antall rader per fil. Velg eller slipp en CSV-fil, skriv inn grensen under **Datarader per fil**, og velg **Del CSV**. Last ned og pakk ut ZIP-arkivet før du importerer de nummererte CSV-filene i rekkefølge.

## Eksempel med 2 500 datarader

Sett grensen til 1 000 for å dele `orders.csv` i `orders-part-1.csv`, `orders-part-2.csv` og `orders-part-3.csv`. Filene inneholder henholdsvis 1 000, 1 000 og 500 datarader. Hver fil inneholder også den opprinnelige overskriftsraden, slik at den kan importeres separat. Hvis importverktøyet teller med overskriftsraden, trekker du én fra grensen før du deler filen.

## Overskriftsrader, celler med flere linjer og filformater

Den første posten i CSV-filen brukes som overskriftsrad. Tomme linjer og linjeskift i felt med anførselstegn tolkes etter CSV-reglene. En leveringsadresse eller et notat over flere linjer i én celle med anførselstegn blir værende på samme datarad. Verdier som `00123` beholdes som tekst, selv om et regneark senere viser dem som tall.

Verktøyet beholder filens skilletegn og koding. Du kan bruke UTF-8-filer med eller uten markør for byterekkefølge (BOM). UTF-16-filer må ha en slik markør. CSV-filene og ZIP-arkivet behandles i nettleseren. Bruk [CSV-redigerer](../csv-editor/) for å gjennomgå kolonneoverskriftene eller kontrollere filen før du deler den. Med [Koble sammen CSV-filer etter kolonne](../join-csv-files/) kan du koble tabeller ved å finne samsvar i en valgt kolonne.

## Endre skilletegn i en CSV-fil uten å dele opp celler

Lim inn en tabell eller åpne en CSV-, TSV- eller tekstfil. Sjekk skilletegnet i originalen og antall kolonner. Hvis filen inneholder desimalkomma eller flere typer skilletegn, bør du velge skilletegnet selv. Det automatiske valget kan bli feil, særlig hvis tabellen bare har én rad eller én kolonne. Verktøyet tolker TSV-filer som tabulatordelte med mindre filen angir et annet skilletegn eller du velger et selv.

Velg et skilletegn som passer til programmet du skal importere dataene i. Med automatisk valg konverteres kommaseparert CSV til TSV. Hvis originalen bruker tabulator, semikolon eller loddrett strek som skilletegn, brukes komma i resultatet. Kopier den konverterte teksten eller last ned filen. Dataene behandles lokalt i nettleseren din.

## Bytt fra semikolon til komma i en fil eksportert fra Excel

Med enkelte områdeinnstillinger bruker Excel komma som desimaltegn og semikolon mellom kolonnene. Raden `001;"Lee, Sam";12,50` blir for eksempel til `001,"Lee, Sam","12,50"` i en kommaseparert CSV-fil. Navnet og prisen blir stående i hver sin celle. Hvis du erstatter alle kommaer eller semikolon manuelt, kan verdiene endre seg.

Verktøyet beholder første rad, tomme felt, tomme linjer og linjeskift i felt med anførselstegn rundt. Hvis selve verdien i et slikt felt inneholder et dobbelt anførselstegn, skrives tegnet to ganger. Verktøyet kan også sette anførselstegn rundt felt med andre vanlige skilletegn eller med mellomrom først eller sist. Tall, datoer og formler behandles som tekst under konverteringen.

## Hva bør du sjekke før import?

Filene du laster ned, er kodet i UTF-8. En Excel-instruksjon som `sep=;` i starten av filen angir skilletegnet i originalen og utelates fra resultatet. Bruk UTF-8 eller UTF-16 med byterekkefølgemerke (BOM) når du åpner filer. Tabulatordelte resultater bruker samme regler for anførselstegn som CSV. Sjekk derfor at programmet du importerer til, støtter felt i anførselstegn.

Regnearkprogrammer kan fjerne innledende nuller eller beregne formler når du åpner tekstfiler. Importer identifikatorer som tekst, og kontroller verdier fra ukjente kilder før du åpner dem i et regneark. Bruk [CSV-redigereren](/no/tools/csv-editor/) for å endre enkeltceller og [CSV / TSV til XLSX-konvertereren](/no/tools/csv-to-xlsx-converter/) for å lage en Excel-arbeidsbok. Har du bare én liste, kan du bruke [Konverter kommaseparerte lister](/no/tools/comma-separated-list-converter/).

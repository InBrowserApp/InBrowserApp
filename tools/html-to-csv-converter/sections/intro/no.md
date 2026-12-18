## Hent en tabell fra en nettside

Kopier tabellen i nettleseren og lim den inn i kildefeltet. Hvis utklippstavlen inneholder HTML, bruker konverteren denne merkingen. Hvis du bare ser ren tekst, kopier `<table>`-elementet fra sidekilden eller åpne en lagret UTF-8 HTML-fil. En nettadresse alene laster ikke siden.

Velg en tabell når det finnes flere. Forhåndsvisningen viser opptil 10 rader. Kopier eller last ned hele den valgte tabellen, inkludert overskriftsrader. Nedlastingen inneholder et UTF-8-byteordensmerke som hjelper regneark med å gjenkjenne tekst på andre språk.

## Slik blir tabellceller til CSV-felt

Hver `<tr>` blir en rad. En celle med `Tea, green` etterfulgt av antallet `2` blir `"Tea, green","2"`. Doble anførselstegn inni en verdi dobles. Linjeskift fra `<br>` beholdes inne i feltet med anførselstegn. Bruk [CSV-redigereren](/no/tools/csv-editor/) til å kontrollere eller endre enkeltverdier.

En sammenslått celle beholder teksten øverst til venstre. Andre posisjoner dekket av `rowspan` eller `colspan` er tomme. Korte rader fylles ut med tomme felt. Nestede tabeller listes separat, og teksten deres tas ikke med i den overordnede tabellen.

## Hva eksporteres?

Konverteren leser HTML-strukturen lokalt. Den kjører ikke skript, henter ikke bilder og bruker ikke CSS. Elementer med attributtet `hidden` hoppes over. Lenker bidrar med teksten sin. Farger, formler og interaktive kontroller gjenskapes ikke.

Verdier som ligner regnearkformler får en apostrof foran. Kontroller data du ikke stoler på før du åpner dem, og importer identifikatorer som tekst for å bevare innledende nuller. For motsatt konvertering, bruk [CSV til HTML-tabell](/no/tools/csv-to-html-table-converter/).

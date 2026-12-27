## Gjør en JSON-array om til en HTML-tabell

Lim inn en array med objekter eller åpne en UTF-8-kodet JSON-fil. Hvert objekt blir en rad, og hvert felt blir en kolonneoverskrift. Hvis et API-svar inneholder listen i et felt som `data`, bruker du [JSON-formatereren](../json-formatter/) til å finne og kopiere bare arrayen.

For eksempel gir `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` to rader og tre kolonner. Mayas poengsum forblir `0`. Leos manglende poengsum gir en tom celle. En eksplisitt `null` vises som tekst. Lange numeriske ID-er beholder alle sifrene.

## Slik blir nestede felt til kolonner

Når utvidelse er på, oppretter `{"contact":{"city":"Oslo"}}` en kolonne med navnet `contact.city`. Et bokstavelig punktum i et feltnavn får en omvendt skråstrek, slik at de to banene holdes adskilt. Slå av utvidelse for å beholde hvert nestede objekt som kompakt JSON. Arrayer blir alltid i én celle.

## Kopier tabellen eller last ned en side

Kontroller forhåndsvisningen, og kopier deretter `<table>`-fragmentet til HTML-kildekoden i en rapport eller et blogginnlegg. Kolonneoverskrifter bruker `<th scope="col">` slik at skjermlesere kan knytte dem til dataceller. Konvertereren skriver `A&B` som `A&amp;B`, behandler tagger som tekst og gjør linjeskift om til `<br>`. Nettstedets CSS styrer utseendet.

Last ned den selvstendige HTML-filen for å åpne den direkte i en nettleser. Bruk [JSON til Markdown-tabell](../json-to-markdown-table-converter/) for en README. Bruk [CSV til HTML-tabell](../csv-to-html-table-converter/) for regnearkceller.

Konverteringen skjer lokalt. Grensene er 64 KiB UTF-8-inndata, 50 kolonner og 2 000 dataceller inkludert tomme celler.

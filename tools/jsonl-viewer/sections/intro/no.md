## Hva er JSONL og NDJSON?

JSON Lines (JSONL) og linjedelt JSON (NDJSON) lagrer én fullstendig JSON-verdi per linje. Apper skriver vanligvis ett objekt for hver loggoppføring, hendelse eller eksporterte rad. Lister, tekststrenger, tall, boolske verdier og `null` er også gyldige. Hver linje står for seg selv, så programmer kan lese eller legge til oppføringer etter hvert som de kommer inn. Derfor brukes formatet ofte i strukturerte logger, hendelsesstrømmer, databaseeksporter og datasett for maskinlæring.

## Slik åpner og søker du i en JSONL-fil

Åpne en lokal `.jsonl`-, `.ndjson`-, `.log`- eller tekstfil, dra den til verktøyet eller lim inn innholdet i kildefeltet. Verktøyet kontrollerer hver linje så snart innholdet er tilgjengelig. Utvid en oppføring for å se formatert JSON eller kopiere den opprinnelige teksten. Søket går gjennom feltnavn og verdier slik de står i kilden, uavhengig av store og små bokstaver. De opprinnelige linjenumrene vises også når du søker eller bytter side.

Filer og innlimt tekst behandles lokalt i nettleseren.

## Slik finner og retter du ugyldige NDJSON-linjer

Velg **Bare feil** for å se alle linjene som inneholder feil. Utvid en linje for å lese feilmeldingen fra JSON-parseren og se den opprinnelige teksten. Linjenummeret viser hvor du finner linjen i tekstredigereren. Gyldige oppføringer er fortsatt tilgjengelige mens du feilsøker.

Vanlige årsaker er en ufullstendig oppføring, en nøkkel uten anførselstegn, et overflødig komma til slutt eller en oppføring som er fordelt over flere linjer. Bruk UTF-8-tekst med én verdi per linje. Både LF og Windows-linjeskift (CRLF) støttes. Tomme linjer rapporteres som feil, og filen kan ende med et linjeskift. Validatoren kontrollerer JSON-syntaksen på hver linje. Oppføringene kan ha ulike felter og trenger ikke å følge et JSON Schema.

## Når bør du bruke JSON-formatereren?

Bruk [JSON-formatereren](../json-formatter/) for ett enkelt JSON-dokument, for eksempel et formatert API-svar eller en liste med flere objekter. Bruk denne viseren når hver linje er en egen oppføring, uten komma mellom linjene eller en omsluttende liste.

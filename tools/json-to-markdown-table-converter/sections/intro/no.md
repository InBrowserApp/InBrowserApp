## Gjør en JSON-array om til en Markdown-tabell

Lim inn en array av objekter eller åpne en UTF-8 JSON-fil. Hvert objekt blir en rad. Felt som finnes senere i arrayen får også kolonner. Sjekk forhåndsvisningen og kopier Markdown til en GitHub-README, sak eller pull request. Du kan også laste ned en `.md`-fil.

For eksempel gir `[{"name":"Maya","score":0},{"name":"Leo"}]` to rader med `name` og `score`. Mayas poengsum er `0`. Leos celle er tom fordi feltet mangler. En eksplisitt `null` vises som teksten `null`. Store numeriske ID-er beholder sifrene.

## Nøstede felt og arrayer

Med utvidelse på gir `{"contact":{"city":"Oslo"}}` en kolonne kalt `contact.city`. Et punktum i en bokstavelig nøkkel merkes med omvendt skråstrek for å skille det fra en nøstet sti. Slå av utvidelse for å beholde objektet som kompakt JSON. Arrayer blir alltid i én celle.

Hvis svaret omslutter postene i et felt som `data`, kopier bare denne arrayen. Bruk [JSON-formatereren](/no/tools/json-formatter/) til å undersøke strukturen først.

## Hva skjer med Markdown-tegn?

Konverteren escaper loddrette streker og formateringstegn slik at en verdi som `A|B` blir i én celle. Linjeskift i strenger blir `<br>`. Forhåndsvisningen viser dataene. Visningsdetaljer som automatiske lenker avhenger av målstedet. Bruk [Markdown-tabellredigereren](/no/tools/markdown-table-editor/) til å endre justering eller enkeltceller.

Behandlingen skjer i nettleseren. Inndata er begrenset til 64 KiB, 50 kolonner og 2 000 dataceller, inkludert tomme celler.

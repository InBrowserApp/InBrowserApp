## Slik trekker du ut e-postadresser fra tekst

Lim inn mottakerlinjen fra en melding, møtenotater eller celler fra et regneark. Listen oppdateres mens du skriver. Navn, vinkelparenteser og omkringliggende tegnsetting utelates. Kopier adressene eller last ned en tekstfil med én adresse per linje.

For eksempel inneholder `Ana <Ana@example.org>, sam+team@events.example.com, Ana@EXAMPLE.ORG` tre treff. Med **Fjern duplikater** aktivert inneholder listen to adresser i opprinnelig rekkefølge.

- `Ana@example.org`
- `sam+team@events.example.com`

## Hvilke adresser regnes som duplikater?

Domenenavn skiller ikke mellom store og små bokstaver, så den første skrivemåten av `Ana@example.org` beholdes. Delen før @ kan skille mellom store og små bokstaver. Verktøyet holder `Ana@example.org`, `ana@example.org` og `Ana+work@example.org` atskilt. Det bruker ikke leverandørspesifikke regler for punktum eller plusstillegg. Slå av fjerning av duplikater for å beholde alle forekomster.

## Hva gjenkjenner verktøyet?

Det søker etter vanlige ASCII-e-postadresser med punktum i domenet, inkludert underdomener og plusstillegg. Lokale deler i anførselstegn, adresser utenfor ASCII og tilslørte former som `name [at] example.com` er ikke omfattet. Kontroller listen før bruk, særlig hvis kilden inneholder kode eller URL-er.

Teksten blir i nettleseren. Verktøyet åpner ikke lenker eller kontakter e-postservere. At en adresse blir funnet, beviser ikke at postkassen finnes. Bruk [e-postvalidatoren](/no/tools/email-validator/) for å kontrollere syntaksen til én adresse.

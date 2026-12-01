## Konverter CSV-oppføringer til SQL INSERT-setninger

Lim inn dataene dine eller åpne en lokal CSV- eller TSV-fil i UTF-8. Velg SQLite eller PostgreSQL, angi måltabellen og trykk på **Generer SQL**. Verktøyet leser komma, semikolon og tabulator som skilletegn. Velg skilletegn selv hvis det blir oppdaget feil. Forhåndsvis og kopier `INSERT`-setningene, eller last ned en `.sql`-fil. Konverteringen skjer i nettleseren.

## Tilpass dataene til en eksisterende databasetabell

Skriv inn tabellnavnet slik det står i databasen. Bruk det valgfrie skjemafeltet til å angi hvilket skjema tabellen ligger i, for eksempel `public` i PostgreSQL. Hvis den første CSV-oppføringen inneholder kolonnenavn, bestemmer navnene hvilken kolonne hvert felt havner i. Slå av dette valget hvis filen mangler kolonneoverskrifter, og ordne feltene i samme rekkefølge som kolonnene i måltabellen. Alle dataoppføringer bør ha like mange felt.

## Behold tekstverdier og håndter tomme felt

Verktøyet omslutter hvert felt med enkle anførselstegn, også verdier som `0012`, navn som `O'Connor` og tekst med linjeskift. Datatypen til hver målkolonne bestemmer hvordan databasen lagrer verdiene. I en tekstkolonne beholder `0012` nullene foran. Tomme felt blir som standard tomme strenger. Slå på **Skriv tomme felt som NULL** for å sette inn SQL-`NULL` i stedet.

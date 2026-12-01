## Åpne et GraphQL-skjema

Lim inn et skjema skrevet i GraphQL Schema Definition Language (SDL), åpne en skjemafil, eller importer et GraphQL-introspeksjonsresultat i JSON-format. Velg **Utforsk skjema** for å se typene og de egendefinerte direktivene. Du kan utforske lagrede skjemaer også for API-er som nettleseren ikke har tilgang til.

## Gå fra et felt til typen det bruker

Velg **Bruk eksempel** og åpne roten for spørringer. Finn feltet `book`, se på det påkrevde argumentet `id: ID!`, og velg `Book` for å se hvilke felter du kan hente. En avsluttende `!` betyr at typen ikke tillater null. Hakeparenteser, som i `[Book!]!`, markerer en liste. Plasseringen av utropstegnene viser om listen eller elementene i den kan være null.

## Les introspeksjonsresultater i JSON

Åpne introspeksjonsresultatet du har lagret fra GraphQL-klienten din. Utforskeren kan lese et JSON-objekt med `__schema` eller et svar med `data.__schema`. En vanlig GraphQL-spørring returnerer dataposter. Eksporter skjemaet fra klienten eller kjør en introspeksjonsspørring for å få en fil som beskriver API-et.

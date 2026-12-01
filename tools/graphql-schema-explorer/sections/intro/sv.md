## Öppna ett GraphQL-schema

Klistra in en GraphQL-schemadefinition i SDL (Schema Definition Language), öppna en schemafil eller importera ett GraphQL-introspektionsresultat i JSON. Välj **Utforska schemat** för att gå igenom typer och egna direktiv. Du kan använda ett sparat schema även när API:et inte går att nå från webbläsaren.

## Följ ett fält till dess typ

Välj **Använd exempel** och öppna **Frågerot**. Leta upp fältet `book`, kontrollera det obligatoriska argumentet `id: ID!` och välj `Book` för att se vilka fält du kan begära. Ett avslutande `!` betyder att typen inte får vara null. Hakparenteser, som i `[Book!]!`, anger en lista. Utropstecknens placering visar om själva listan och dess element får vara null.

## Läs ett introspektionsresultat i JSON

Öppna det sparade introspektionsresultatet från din GraphQL-klient. Utforskaren läser ett JSON-objekt med `__schema` eller ett svar med `data.__schema`. Ett vanligt GraphQL-frågesvar innehåller de poster du begärt. Använd klientens schemaexport eller en introspektionsfråga för att hämta en fil som beskriver API:et.

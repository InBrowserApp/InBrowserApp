## Een GraphQL-schema openen

Plak een GraphQL-schema in Schema Definition Language (SDL), open een schemabestand of importeer een GraphQL-introspectieresultaat in JSON. Kies **Schema verkennen** om types en aangepaste directives te bekijken. Zo kun je ook opgeslagen schema’s bekijken van API’s die je vanuit je browser niet kunt bereiken.

## Van een veld naar het bijbehorende type gaan

Kies **Voorbeeld openen** en open het query-hoofdtype. Zoek het veld `book`, bekijk het verplichte argument `id: ID!` en selecteer `Book` om te zien welke velden je kunt opvragen. Een `!` aan het einde geeft aan dat de waarde niet null mag zijn. Vierkante haken, zoals in `[Book!]!`, markeren een lijst. De uitroeptekens geven aan of de lijst en de bijbehorende elementen null mogen zijn.

## Introspectieresultaten in JSON lezen

Open het introspectieresultaat dat je in je GraphQL-client hebt opgeslagen. De verkenner accepteert het JSON-object met `__schema` of een antwoord met `data.__schema`. Een gewone GraphQL-query levert gegevensrecords op. Exporteer het schema vanuit je client of sla het resultaat van een introspectiequery op om een bestand te krijgen dat de API beschrijft.

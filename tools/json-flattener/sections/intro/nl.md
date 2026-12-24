## JSON afvlakken tot sleutelpaden

Plak een API-respons of open een UTF-8-bestand. **Afvlakken** zet geneste velden om in één JSON-object. Zo wordt `{"user":{"name":"Maya"},"tags":["web","app"]}` bijvoorbeeld `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Dat helpt om velden tussen reacties te vergelijken of vertaalsleutels te bewerken. Gebruik de [JSON-naar-CSV-converter](/nl/tools/json-to-csv-converter/) om records in spreadsheetkolommen te plaatsen.

## Objecten en arrays herstellen

Kies **Herstellen** om geneste JSON uit een vlak object op te bouwen, of gebruik het resultaat als invoer om de omzetting om te keren. Een punt scheidt objectsleutels. Array-indexen beginnen bij nul en staan tussen vierkante haken. Een array op het hoogste niveau gebruikt paden zoals `[0].name`. Het pad `items.0` verwijst naar een objectsleutel `0`, terwijl `items[0]` naar een array-element verwijst.

Gebruik een sleutel tussen aanhalingstekens en vierkante haken voor een letterlijke punt, haak of lege naam. Het pad `["a.b"]` staat bijvoorbeeld voor één sleutel. In JSON moeten de aanhalingstekens worden geëscaped, zoals in `{"[\"a.b\"]":1}`. Grote getallen, nullwaarden, lege objecten en arrays blijven behouden. Een lege hoofdarray blijft `[]`.

## Waarom kan een omzetting mislukken?

Elke vlakke waarde moet een scalair, leeg object of lege array zijn. Dubbele sleutels, ontbrekende array-indexen en conflicten zoals `a` samen met `a.b` worden afgewezen om gegevensverlies te voorkomen. Bekijk de invoer met de [JSON-formatter](/nl/tools/json-formatter/). Alles gebeurt in de browser. Invoer en uitvoer zijn elk beperkt tot 1 MiB, 64 niveaus en 50.000 knooppunten.

## Een API-respons omzetten naar SQL-rijen

Plak een JSON-object of array van objecten of open een UTF-8-bestand. Kies de database die de instructies uitvoert en voer een bestaande tabelnaam zonder omringende aanhalingstekens in. Voer zo nodig het schema apart in. Controleer het voorbeeld vóór kopiëren of downloaden. De converter draait lokaal en verbindt nooit met je database.

Met SQLite en tabel `users` levert deze invoer

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

het volgende op

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## JSON-waarden naar SQL

Elke unieke sleutel op het hoogste niveau wordt een geciteerde kolomnaam. Een ontbrekende sleutel en JSON `null` geven beide SQL `NULL`, zodat een ontbrekend veld geen kolomstandaard activeert. Lege strings blijven leeg. SQLite behandelt ASCII-kolomnamen die alleen in hoofdletters verschillen als identiek.

Getallen worden uitgegeven zoals geschreven. De database en het kolomtype bepalen de opgeslagen precisie. Houd identificaties zoals `"0012"` als strings in tekstkolommen. Booleans worden `TRUE` of `FALSE` in PostgreSQL en `1` of `0` in SQLite.

Geneste objecten en arrays blijven samen als JSON-tekst. Gebruik eerst de [JSON-flattener](../json-flattener/) om geneste eigenschappen in kolommen te splitsen. Gebruik voor spreadsheetgegevens de [CSV-naar-SQL-converter](../csv-to-sql-insert-converter/).

De uitvoer gebruikt batches van maximaal 500 rijen. Controleer kolomtypen, beperkingen en rechten vóór uitvoering. Een herhaalde insert kan gegevens dupliceren of een unieke beperking schenden.

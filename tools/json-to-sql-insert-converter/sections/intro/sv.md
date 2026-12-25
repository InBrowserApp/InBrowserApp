## Gör ett API-svar till SQL-rader

Klistra in ett JSON-objekt eller en array med objekt, eller öppna en UTF-8-fil. Välj databasen som ska köra satserna och ange ett befintligt tabellnamn utan omgivande citattecken. Ange schema separat vid behov. Granska förhandsvisningen före kopiering eller nedladdning. Konverteraren körs lokalt och ansluter aldrig till databasen.

Med SQLite och tabellen `users` ger denna indata

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

följande resultat

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Så motsvarar JSON-värden SQL

Varje unik nyckel på toppnivå blir ett citerat kolumnnamn. En saknad nyckel och JSON `null` ger båda SQL `NULL`, så ett saknat fält utlöser inte kolumnens standardvärde. Tomma strängar förblir tomma. SQLite behandlar ASCII-kolumnnamn som bara skiljer sig i versaler och gemener som identiska.

Tal skrivs ut som de anges. Databasen och kolumntypen bestämmer lagrad precision. Behåll identifierare som `"0012"` som strängar i textkolumner. Booleska värden blir `TRUE` eller `FALSE` i PostgreSQL och `1` eller `0` i SQLite.

Nästlade objekt och arrayer hålls ihop som JSON-text. För att dela nästlade egenskaper i kolumner, använd först [JSON-utplattaren](../json-flattener/). För kalkylbladsdata, använd [CSV till SQL-konverteraren](../csv-to-sql-insert-converter/).

Utdata använder batcher om högst 500 rader. Kontrollera kolumntyper, begränsningar och behörigheter före körning. En upprepad infogning kan duplicera data eller bryta mot ett unikhetsvillkor.

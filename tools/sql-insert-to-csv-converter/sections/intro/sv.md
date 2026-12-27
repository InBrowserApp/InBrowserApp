## Omvandla INSERT-satser till CSV

Klistra in en eller flera `INSERT INTO`-satser eller öppna en UTF-8 SQL-fil. Omvandlingen sker i webbläsaren utan databasanslutning. Förhandsvisningen uppdateras när du redigerar. Kopiera eller ladda ner hela CSV-filen för att granska startdata i ett kalkylblad.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Kolumnlistan ger rubriken. Utan den börjar CSV-filen med första dataraden. Håll tabellnamn, valfritt schema, kolumnordning och citattecken för identifierare konsekventa mellan satserna. Separera satser med semikolon.

## Vilken SQL kan jag använda?

Använd enkel `INSERT INTO … VALUES` med decimaltal, booleska värden, `NULL` och strängar inom enkla citattecken. Dubblera apostrofer i en sträng. Kommatecken och radbrytningar i strängar stannar i samma fält. Omvända snedstreck i vanliga strängar är bokstavliga. För PostgreSQL escape-strängar stöds bara dubbla omvända snedstreck och escapade apostrofer. Använd dubbla citattecken eller backticks runt identifierare med blanksteg.

Verktyget läser bokstavliga rader. Det kan inte köra frågor, utvärdera funktioner, tillämpa standardvärden eller återställa en databasdump. Ta först bort schemadefinitioner och andra satser. Öppna en faktisk SQLite-databas i [SQLite-visaren](/sv/tools/sqlite-viewer/). För att skapa satser från kalkylbladsrader använder du [CSV till SQL INSERT](/sv/tools/csv-to-sql-insert-converter/).

## NULL, text och kalkylbladsformler

Som standard ger SQL `NULL` och en tom sträng båda ett tomt fält. NULL-alternativet skriver `NULL` för saknade värden, vilket ser likadant ut som den bokstavliga strängen `'NULL'`. CSV lagrar inte databastyper.

Formelskyddet lägger en apostrof framför text som kan utlösa kalkylbladsformler. Stäng bara av det för betrodd indata om du behöver originaltexten. Importera identifierare som text för att behålla inledande nollor och långa tal. [CSV-redigeraren](/sv/tools/csv-editor/) hjälper dig att granska exporterade fält.

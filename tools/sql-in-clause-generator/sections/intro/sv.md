## Gör en kalkylbladskolumn till ett SQL-filter

Kopiera en kolumn utan rubrik och klistra in ett värde per rad. Välj **IN** för träffar eller **NOT IN** för att utesluta dem. Kopiera fragmentet efter kolumnnamnet i frågan. Generatorn körs lokalt utan databasanslutning.

Dessa tre produktkoder ger den visade frågan i textläge.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Apostrofen dubbleras i SQL-litteralen. Kommatecknet förblir en del av den sista koden. Om värdena finns i en kommaseparerad rad, använd först [listomvandlaren](/sv/tools/comma-separated-list-converter/) för att sätta varje objekt på en egen rad.

## När ska jag använda heltal?

Använd **Text** för postnummer, kontonummer med inledande nollor och namn. Ange råvärden utan SQL-citattecken. Heltalsläget accepterar heltal med valfritt tecken och tar bort inledande nollor. Alla siffror i stora ID:n behålls, men databaskolumnen måste stödja intervallet.

Tomma rader hoppas över. Stäng av trimning om omgivande blanksteg är viktiga. När dubbletter tas bort behålls första förekomsten efter formatering. För längre listor kan du sätta varje SQL-värde på en rad och använda [SQL-formateraren](/sv/tools/sql-formatter-and-linter/) för resten av frågan.

## Hur hanteras NULL och omvända snedstreck?

I textläge blir NULL strängen `'NULL'`. Ett databasnullvärde kräver `IS NULL`. För att inkludera rader med saknade koder och utesluta vissa värden kan du använda `code NOT IN ('A', 'B') OR code IS NULL`.

Använd SQLite eller PostgreSQL med `standard_conforming_strings` aktiverat. Omvända snedstreck förblir bokstavliga. Andra inställningar och databaser kan tolka dem annorlunda. Bind värden som frågeparametrar i applikationskod. För stora datamängder kan en mellanlagringstabell och join vara lämpligt.

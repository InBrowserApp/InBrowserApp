## Een spreadsheetkolom omzetten naar een SQL-filter

Kopieer een kolom zonder koptekst en plak één waarde per regel. Kies **IN** voor overeenkomsten of **NOT IN** om ze uit te sluiten. Kopieer het fragment achter de kolomnaam in je query. De generator werkt lokaal zonder databaseverbinding.

Deze drie productcodes leveren in tekstmodus de getoonde query op.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

De apostrof wordt verdubbeld in het SQL-literal. De komma blijft onderdeel van de laatste code. Gebruik bij een kommagescheiden rij eerst de [lijstconverter](/nl/tools/comma-separated-list-converter/) om elk item op een eigen regel te zetten.

## Wanneer gebruik ik gehele getallen?

Gebruik **Tekst** voor postcodes, rekeningnummers met voorloopnullen en namen. Voer ruwe waarden in zonder SQL-aanhalingstekens. De modus voor gehele getallen accepteert een optioneel teken en verwijdert voorloopnullen. Alle cijfers van grote ID’s blijven behouden, maar de databasekolom moet hun bereik ondersteunen.

Lege regels worden overgeslagen. Zet bijsnijden uit als omringende spaties belangrijk zijn. Bij het verwijderen van duplicaten blijft de eerste vermelding na opmaak behouden. Zet bij lange lijsten elke SQL-waarde op een regel en gebruik de [SQL-formatter](/nl/tools/sql-formatter-and-linter/) voor de rest van de query.

## Hoe worden NULL en backslashes verwerkt?

In tekstmodus wordt NULL de tekenreeks `'NULL'`. Een database-null vereist `IS NULL`. Gebruik bijvoorbeeld `code NOT IN ('A', 'B') OR code IS NULL` om rijen zonder code op te nemen en bepaalde waarden uit te sluiten.

Gebruik SQLite of PostgreSQL met `standard_conforming_strings` ingeschakeld. Backslashes blijven letterlijk. Andere instellingen en databases kunnen ze anders interpreteren. Bind waarden in applicatiecode als queryparameters. Overweeg bij grote datasets een stagingtabel te laden en te joinen.

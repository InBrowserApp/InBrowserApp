## INSERT-instructies converteren naar CSV

Plak één of meer `INSERT INTO`-instructies of open een UTF-8 SQL-bestand. De conversie gebeurt in je browser zonder databaseverbinding. Het voorbeeld wordt tijdens bewerken bijgewerkt. Kopieer of download de volledige CSV om startgegevens in een spreadsheet te bekijken.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

De kolomlijst levert de koptekst. Zonder lijst begint de CSV met de eerste gegevensrij. Houd tabelnaam, optioneel schema, kolomvolgorde en aanhalingstekens voor identifiers consistent. Scheid instructies met een puntkomma.

## Welke SQL kan ik gebruiken?

Gebruik gewone `INSERT INTO … VALUES` met decimale getallen, booleans, `NULL` en enkelvoudig geciteerde tekenreeksen. Verdubbel een apostrof binnen een tekenreeks. Komma’s en regeleinden binnen tekenreeksen blijven in hetzelfde veld. Backslashes in gewone tekenreeksen zijn letterlijk. Voor PostgreSQL-escapetekenreeksen worden alleen dubbele backslashes en ge-escapete apostrofs ondersteund. Gebruik dubbele aanhalingstekens of backticks rond identifiers met spaties.

Deze tool leest letterlijke rijen. Hij voert geen query’s uit, evalueert geen functies, past geen standaardwaarden toe en herstelt geen databasedump. Verwijder eerst schemadefinities en andere instructies. Open een echte SQLite-database in de [SQLite-viewer](/nl/tools/sqlite-viewer/). Gebruik [CSV naar SQL INSERT](/nl/tools/csv-to-sql-insert-converter/) om instructies uit rijen te maken.

## NULL, tekst en spreadsheetformules

Standaard leveren SQL `NULL` en een lege tekenreeks beide een leeg veld op. De NULL-optie schrijft `NULL` voor ontbrekende waarden, wat er hetzelfde uitziet als de letterlijke tekenreeks `'NULL'`. CSV bewaart geen databasetypen.

Formulebescherming voegt een apostrof toe aan tekst die spreadsheetformules kan activeren. Schakel dit alleen uit voor vertrouwde invoer als je de oorspronkelijke tekst nodig hebt. Importeer identifiers als tekst om voorloopnullen en lange getallen te behouden. De [CSV-editor](/nl/tools/csv-editor/) helpt geëxporteerde velden te inspecteren.

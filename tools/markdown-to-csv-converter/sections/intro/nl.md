## Hoe zet je een Markdown-tabel om naar CSV?

Plak de oorspronkelijke Markdown uit een README, notitie of chatbericht. Je kunt ook een `.md`-bestand in UTF-8 openen. Staan er meerdere tabellen in? Kies dan de juiste aan de hand van de kolomkoppen. Het voorbeeld toont maximaal 10 rijen. Bij het kopiëren of downloaden krijg je de hele geselecteerde tabel inclusief de koprij.

Deze tabel heeft twee kolommen. De dubbele punt lijnt de aantallen in Markdown rechts uit.

```markdown
| Artikel     | Aantal |
| ----------- | -----: |
| Thee, groen |      2 |
| Koffie      |      3 |
```

De uitlijningsregel vervalt in de CSV. De komma in de eerste artikelnaam blijft binnen het veld tussen aanhalingstekens.

```csv
"Artikel","Aantal"
"Thee, groen","2"
"Koffie","3"
```

## Waarom ontbreekt er een tabel of zie ik extra kolommen?

Gebruik tabellen in de stijl van GitHub met verticale strepen, een koprij en een scheidingsregel met evenveel kolommen. Laat voor en na de tabel een regel leeg om de tabel van de tekst te scheiden. Tabellen in codeblokken gelden als voorbeelden. Verwijder de backticks rond het blok om de tabel om te zetten. Heb je een tabel gekopieerd zoals je die op een webpagina ziet? Gebruik dan de [HTML-naar-CSV-converter](/nl/tools/html-to-csv-converter/).

Schrijf `A \| B` om een verticale streep in een cel te behouden. Zet ook bij inlinecode een backslash voor de streep. De converter behoudt de tekst van links en inlinecode, verwijdert markeringen voor nadruk en verdubbelt aanhalingstekens in CSV-velden.

## Het bestand in een spreadsheet openen

Het gedownloade bestand heeft een UTF-8-markering (BOM) zodat spreadsheetprogramma’s ook letters met accenten en andere tekens goed herkennen. Voor waarden die op formules lijken komt een apostrof. Importeer identificatiecodes als tekst om voorloopnullen te behouden. Gebruik de [CSV-editor](/nl/tools/csv-editor/) om waarden aan te passen of de [Markdown-tabeleditor](/nl/tools/markdown-table-editor/) voor de omgekeerde conversie.

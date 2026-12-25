## Wie wandle ich eine Markdown-Tabelle in CSV um?

Füge den Markdown-Quelltext aus einer README-Datei, einer Notiz oder einer Chatantwort ein. Du kannst auch eine `.md`-Datei in UTF-8 öffnen. Wähle bei mehreren Tabellen die gewünschte anhand der Spaltenüberschriften aus. Die Vorschau zeigt bis zu 10 Zeilen. Beim Kopieren oder Herunterladen erhältst du die gesamte ausgewählte Tabelle inklusive Kopfzeile.

Diese Tabelle hat zwei Spalten. Der Doppelpunkt richtet die Mengenangaben in Markdown rechtsbündig aus.

```markdown
| Artikel   | Menge |
| --------- | ----: |
| Tee, grün |     2 |
| Kaffee    |     3 |
```

Die CSV-Ausgabe lässt die Zeile für die Ausrichtung weg. Das Komma im ersten Artikelnamen bleibt innerhalb der Anführungszeichen im selben Feld.

```csv
"Artikel","Menge"
"Tee, grün","2"
"Kaffee","3"
```

## Warum fehlt eine Tabelle oder hat zu viele Spalten?

Verwende Tabellen wie auf GitHub mit senkrechten Strichen, einer Kopfzeile und einer passenden Trennzeile. Trenne die Tabelle durch Leerzeilen vom umgebenden Text. Tabellen in Codeblöcken gelten als Beispiele. Entferne die umschließenden Backticks, um sie umzuwandeln. Für eine aus der Webseitenansicht kopierte Tabelle nutze den [HTML-zu-CSV-Konverter](/de/tools/html-to-csv-converter/).

Schreibe `A \| B`, damit der senkrechte Strich in der Zelle bleibt. Setze auch in Inline-Code einen umgekehrten Schrägstrich davor. Der Konverter behält Linktexte und den Inhalt von Inline-Code bei, entfernt Hervorhebungszeichen und verdoppelt Anführungszeichen innerhalb von CSV-Feldern.

## CSV in einer Tabellenkalkulation öffnen

Die heruntergeladene Datei enthält eine UTF-8-Bytereihenfolgemarkierung (BOM), damit Tabellenkalkulationen auch Umlaute und andere Sonderzeichen richtig lesen. Vor möglichen Formeln steht ein Apostroph. Importiere Kennungen als Text, um führende Nullen zu erhalten. Ändere Werte im [CSV-Editor](/de/tools/csv-editor/) oder nutze für die umgekehrte Umwandlung den [Markdown-Tabelleneditor](/de/tools/markdown-table-editor/).

## So transponierst du eine CSV-Datei oder Tabelle

Beim Öffnen einer CSV- oder TSV-Datei wird die Tabelle sofort transponiert. Du kannst auch Zellen aus Excel oder Google Tabellen einfügen und **Tabelle transponieren** wählen. Die erste Zeile wird zur ersten Spalte. Aus einer einspaltigen Liste wird eine einzige Zeile. Die Werte behalten ihre Reihenfolge und die Originaldatei bleibt auf deinem Gerät.

Diese Verkaufsübersicht hat drei Zeilen und vier Spalten.

```csv
Produkt,Januar,Februar,März
Tee,18,21,16
Kaffee,24,19,25
```

Nach dem Transponieren steht jeder Monat in einer eigenen Zeile. Die Tabelle hat jetzt vier Zeilen und drei Spalten.

```csv
Produkt,Tee,Kaffee
Januar,18,24
Februar,21,19
März,16,25
```

## Was passiert mit Überschriften, Anführungszeichen und fehlenden Zellen?

Jede Zeile wird vollständig übernommen, auch Überschriften und mehrfach vorkommende Werte. Steht ein Feld in Anführungszeichen, bleiben Trennzeichen und Zeilenumbrüche in derselben Zelle. Zwei aufeinanderfolgende doppelte Anführungszeichen im Feld werden als ein einziges Anführungszeichen gelesen. Kürzere Zeilen werden rechts mit leeren Zellen aufgefüllt, bis sie so breit sind wie die längste Zeile. Einschließlich dieser leeren Zellen darf die Tabelle höchstens eine Million Zellen enthalten.

Stimmt die Spaltenzahl in der Vorschau nicht, wähle das Trennzeichen selbst. Zur Auswahl stehen Komma, Tabulator, Semikolon und senkrechter Strich. Für einen kopierten Zellbereich wähle **Tabulator**. Dateien können in UTF-8 oder in UTF-16 mit Byte-Reihenfolgemarkierung (BOM) gespeichert sein. Im [CSV-Editor](/de/tools/csv-editor/) kannst du vor dem Transponieren Zeilen filtern oder einzelne Spalten verschieben.

## Tabelle kopieren oder als Datei herunterladen

Mit **Tabelle kopieren** trennst du die Zellen in der Zwischenablage durch Tabulatoren, damit du sie in eine Tabelle einfügen kannst. Kennungen wie `00123` und Werte, die mit `=`, `+`, `-` oder `@` beginnen, erhalten beim Kopieren einen vorangestellten Apostroph. So behandelt das Tabellenprogramm sie als Text.

Lade die Datei mit Trennzeichen herunter, um die ursprünglichen Feldwerte einschließlich führender Nullen zu behalten. Beim Öffnen kann ein Tabellenprogramm manche Werte als Datum, Zahl oder Formel interpretieren. Importiere Daten aus nicht vertrauenswürdigen Quellen als Text. Für eine Excel-Arbeitsmappe öffne die heruntergeladene Datei im [CSV/TSV-zu-XLSX-Konverter](/de/tools/csv-to-xlsx-converter/).

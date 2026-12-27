## CSV in JSON Lines umwandeln

Fügen Sie einen Tabellenbereich ein oder öffnen Sie eine CSV- oder TSV-Datei in UTF-8. Prüfen Sie das erkannte Trennzeichen anhand der Vorschau. Standardmäßig liefert die erste Zeile die JSON-Schlüssel. Jede Überschrift muss eindeutig und nicht leer sein. Beginnt die Datei mit Daten, deaktivieren Sie die Option für die erste Zeile, um Schlüssel wie `column1` und `column2` zu erzeugen.

Jeder Datensatz wird zu einem eigenen JSON-Objekt. Leerzeilen werden übersprungen, leere Zellen bleiben leere Zeichenfolgen. Setzen Sie Felder mit Trennzeichen oder Zeilenumbruch in Anführungszeichen. Ein Zeilenumbruch in einem solchen Feld wird beispielsweise zu `\n` maskiert, sodass das Objekt in einer Zeile bleibt. Die Umwandlung erfolgt lokal im Browser.

## Beispiel mit Produktcode

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Bei aktivierter Werterkennung werden die Mengen zu Zahlen. Die führende Null sorgt dafür, dass jeder Produktcode Text bleibt.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Lassen Sie die Erkennung für Kontonummern und andere Kennungen ausgeschaltet. Standardmäßig ist jeder Wert eine Zeichenfolge. Die Erkennung erkennt JSON-Zahlen und die kleingeschriebenen Literale `true`, `false` und `null`, auch in CSV-Feldern mit Anführungszeichen. Der Konverter schreibt Zahlentoken direkt, manche Programme runden jedoch große ganze Zahlen. Datumsangaben, Dezimalkommas und Werte mit umgebenden Leerzeichen bleiben Text.

## Wann JSONL oder NDJSON sinnvoll ist

[JSON Lines](https://jsonlines.org/) und NDJSON trennen Datensätze durch Zeilenumbrüche. Batch-Importe wie BigQuery können jeweils ein Objekt lesen. Die heruntergeladene UTF-8-Datei enthält keine Byte-Reihenfolgemarkierung und endet mit einem Zeilenumbruch. Kopieren und Herunterladen umfassen alle Datensätze, auch bei verkürzter Vorschau.

Mit dem [JSONL-Betrachter](../jsonl-viewer/) lassen sich einzelne Datensätze prüfen. Für eine API, die ein einzelnes Array erwartet, wählen Sie [CSV zu JSON](../csv-to-json-converter/). Um Datensätze in eine Tabelle zurückzubringen, verwenden Sie [JSONL zu CSV](../jsonl-to-csv-converter/).

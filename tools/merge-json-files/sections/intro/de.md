## JSON-Dateien in Reihenfolge kombinieren

Wähle mindestens zwei UTF-8-JSON-Dateien. Jede muss einen vollständigen JSON-Wert enthalten. Verschiebe die Dateien oder sortiere nach Dateinamen, sodass `part2.json` vor `part10.json` steht. Prüfe die Vorschau und kopiere das Ergebnis oder lade `merged.json` herunter. Die Verarbeitung erfolgt im Browser.

## Arrays und verschachtelte Objekte zusammenführen

Für getrennte Seiten einer API-Antwort ergibt das Zusammenführen von `[1, 2]` und `[2, 3]` das Array `[1, 2, 2, 3]`. Reihenfolge und Duplikate bleiben erhalten. Dasselbe gilt für Arrays innerhalb von Objekten.

Bei Konfigurationsdateien werden Objekte Schlüssel für Schlüssel zusammengeführt. Die Kombination von `{"ui":{"theme":"light","size":12}}` und `{"ui":{"theme":"dark"}}` behält `size` bei 12 und ändert `theme` zu `"dark"`. Sind passende Werte weder zwei Arrays noch zwei Objekte, gewinnt der spätere Wert. Auch `null` ersetzt den früheren Wert, statt den Schlüssel zu löschen. Prüfe vor dem Download die Anzahl der Ersetzungen.

## Dokumente getrennt halten

Wähle **ein Array-Element pro Datei**, um jeden Wurzelwert einschließlich Zeichenketten, Zahlen und gemischter Typen zu erhalten. So werden `[1, 2]` und `[3]` zu `[[1, 2], [3]]`. Große numerische IDs behalten ihre Ziffern.

Für eine Datei mit einem JSON-Wert pro Zeile nutze zuerst den [JSON- und JSONL-Konverter](/de/tools/json-jsonl-converter/). Vergleiche zwei Versionen mit dem [JSON-Vergleich](/de/tools/json-diff-path/).

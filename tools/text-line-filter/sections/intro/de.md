## Zeilen mit bestimmtem Text behalten oder entfernen

Fügen Sie ein Protokoll, eine Spalte mit Bestellnummern oder eine Liste von Pfaden ein. Geben Sie den Suchtext ein und wählen Sie **Behalten**, um passende Zeilen zu übernehmen, oder **Entfernen**, um sie auszuschließen. Das Original bleibt erhalten. Kopieren Sie das Ergebnis oder speichern Sie es als UTF-8-Textdatei.

Suchen Sie beispielsweise in diesen drei Zeilen nach `error`.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Die Standardsuche behält die letzten beiden Zeilen, da `error` auch in `errors` vorkommt. Suchen Sie nach `ERROR` und aktivieren Sie **Groß-/Kleinschreibung beachten**, um nur den Timeout zu behalten.

## Zeilenanfang oder -ende abgleichen

Wählen Sie **Entfernen**, **Beginnt mit** und `#`, um Kommentarzeilen zu entfernen. Ein Leerzeichen vor `#` verhindert einen Treffer. Wählen Sie **Behalten**, **Endet mit** und `.pdf`, um PDF-Pfade zu behalten. Der Punkt ist wörtlich zu verstehen; ein Leerzeichen nach der Endung ist relevant.

Der Filter erhält Reihenfolge, Abstände und Duplikate der ausgewählten Zeilen. Leerzeilen zählen, ein abschließender Zeilenumbruch fügt aber keine weitere Zeile hinzu. Zum Entfernen von Duplikaten oder Sortieren verwenden Sie [Textzeilen sortieren](/de/tools/text-line-sorter/).

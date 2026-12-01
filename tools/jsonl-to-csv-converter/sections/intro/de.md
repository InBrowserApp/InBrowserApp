## JSON Lines in CSV umwandeln

Füge JSON Lines (JSONL oder NDJSON) ein oder öffne eine UTF-8-Datei von deinem Gerät. Jede Zeile enthält ein JSON-Objekt. Wähle ein Trennzeichen, klicke auf **In CSV umwandeln** und kopiere das Ergebnis für Excel, Google Sheets oder ein anderes Datenwerkzeug. Du kannst die Ausgabe auch als Datei herunterladen. Die Umwandlung läuft direkt im Browser.

## Wie aus Datensätzen Tabellenzeilen werden

Jedes Objekt ergibt eine Zeile. Die Schlüssel aller Datensätze werden in der Reihenfolge ihres ersten Auftretens zu Spaltenüberschriften. So bekommen auch Felder aus späteren Zeilen ihre eigene Spalte. Fehlende Felder und JSON-Werte vom Typ `null` ergeben leere Zellen. Leerzeilen werden übersprungen. Verschachtelte Objekte und Arrays bleiben als JSON in einer Zelle erhalten und lassen sich später wieder als strukturierte Daten einlesen.

Enthält der erste Datensatz die Felder `id` und `status` und der zweite `id` und `tags`, entstehen die drei Spalten `id`, `status` und `tags`. In der ersten Zeile bleibt `tags` leer. In der zweiten Zeile bleibt `status` leer, während etwa `["beta","mobile"]` zusammen in der Zelle für `tags` steht.

## CSV in einer Tabellenkalkulation öffnen

Verwende ein Komma für normales CSV, ein Semikolon bei entsprechenden Importeinstellungen oder einen Tabulator für tabulatorgetrennte Werte. Lass **Tabellenformeln als Text behandeln** aktiviert, wenn du Datensätze aus einer unbekannten Quelle in einer Tabellenkalkulation öffnest. Die Option setzt ein Apostroph vor Texte und Überschriften, die als Formeln interpretiert werden könnten. Schalte sie aus, wenn das Zielsystem den ursprünglichen Text erwartet.

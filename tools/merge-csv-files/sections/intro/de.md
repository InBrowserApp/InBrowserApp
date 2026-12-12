## CSV-Dateien mit einer Kopfzeile zusammenführen

Wählen Sie mindestens zwei CSV- oder TSV-Dateien aus oder legen Sie sie gemeinsam ab. Die erste Zeile jeder Datei enthält die Spaltennamen. Die Vorschau zeigt, wie die Daten zugeordnet werden. Verschieben Sie eine Datei mit den Pfeilen nach oben oder unten und wählen Sie **Zusammengeführte CSV herunterladen**. Die Zeilen jeder Datei behalten ihre ursprüngliche Reihenfolge, einschließlich Duplikaten.

## Was passiert bei unterschiedlicher Spaltenreihenfolge?

Probieren Sie die Monatsberichte aus. Der Januar enthält `Order ID,Item,Units`, der Februar `Item,Order ID,Region`. Die kombinierte Datei enthält vier Spalten in dieser Reihenfolge: `Order ID,Item,Units,Region`. Die Bestellnummern des Februars stehen unter `Order ID`, obwohl die Spalte verschoben wurde. Die Region für Januar und die Stückzahlen für Februar bleiben leer.

Spalten erscheinen in der Reihenfolge ihres ersten Auftretens. Leerzeichen um eine Überschrift werden ignoriert, `SKU` und `sku` sind jedoch getrennte Spalten. Benennen Sie leere oder doppelte Überschriften vor dem Zusammenführen im [CSV-Editor](../csv-editor/) um. Um eine Zeile ihrem Bericht zuzuordnen, wählen Sie **Quelldateinamen in jede Zeile aufnehmen**. Eine neue Spalte namens `source_file` wird hinzugefügt; ist der Name bereits vergeben, erhält sie eine Zahl als Suffix.

## Zeilen anhängen oder Datensätze anhand einer ID zuordnen?

Hängen Sie Zeilen an, wenn jede Datei weitere Datensätze derselben Art enthält, etwa Bestellungen aus verschiedenen Monaten. Wenn eine Datei Bestellungen und eine andere Kundendaten enthält, verwenden Sie [CSV-Dateien anhand einer Spalte zusammenführen](../join-csv-files/), um sie anhand der Kunden-ID zuzuordnen. Um die kombinierte Datei für kleinere Importe aufzuteilen, verwenden Sie [CSV-Datei nach Zeilen aufteilen](../csv-splitter/).

## Welche CSV-Formate funktionieren?

Verwenden Sie UTF-8 oder UTF-16 mit Byte-Reihenfolge-Markierung. Das Tool erkennt gängige Trennzeichen wie Kommas, Semikolons, Tabulatoren und senkrechte Striche. Wenn Dezimalkommas die Erkennung stören, setzen Sie `sep=;` in eine eigene Zeile über der Kopfzeile, um ein Semikolon als Trennzeichen festzulegen. Zeilenumbrüche innerhalb einer zitierten Zelle bleiben erhalten, leere Zeilen werden übersprungen. Der Download ist eine kommagetrennte UTF-8-Datei mit Byte-Reihenfolge-Markierung. Werte wie `00123` behalten ihre Nullen in der CSV-Datei. Importieren Sie die Spalte als Text, damit die Nullen in einer Tabellenkalkulation sichtbar bleiben.

Die Zusammenführung erfolgt im Browser. Zellwerte bleiben erhalten, auch Text, den eine Tabellenkalkulation als Formel ausführen könnte. Prüfen Sie Dateien aus unbekannten Quellen, bevor Sie das Ergebnis in einer Tabellenkalkulation öffnen.

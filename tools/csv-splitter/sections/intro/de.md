## CSV-Datei nach Größe oder Zeilenanzahl aufteilen

Wählen Sie **Dateigröße**, wenn ein Uploadformular die Größe jeder CSV begrenzt. Wählen Sie **Zeilenanzahl**, wenn das Importprogramm die Anzahl der Datensätze begrenzt. Wählen Sie **CSV aufteilen**, laden Sie das ZIP herunter und entpacken Sie die nummerierten Dateien vor dem Import in der richtigen Reihenfolge.

## CSV in Dateien von höchstens 5 MB aufteilen

Setzen Sie **Maximale Größe pro CSV** auf `5` und wählen Sie **MB**. Jede entpackte Datei kann bis zu 5.000.000 Byte enthalten. Für ein Limit von 500 KB wählen Sie **KB** und geben `500` ein. Ein KB entspricht 1.000 Byte. Das Limit gilt für jede CSV vor der Komprimierung; das ZIP selbst kann daher größer oder kleiner sein.

Jeder Teil enthält die Kopfzeile. Das Tool zählt die tatsächlich kodierten Bytes einschließlich Anführungszeichen, Zeilenenden, einer vorhandenen Byte-Reihenfolge-Markierung und einer gegebenenfalls vorhandenen Trennzeichenanweisung. Würde der nächste Datensatz das Limit überschreiten, beginnt eine neue Datei. Eine lange Notiz kann dazu führen, dass ein Teil weniger Zeilen enthält als ein anderer. Passen ein Datensatz und seine Kopfzeile nicht in einen leeren Teil, nennt die Meldung die Datenzeile und die benötigten Bytes. Erhöhen Sie das Limit oder bearbeiten Sie die Zeile vor einem erneuten Versuch.

## Beispiel mit 2.500 Datenzeilen

Geben Sie 1.000 als Zeilenlimit ein, um `orders.csv` in `orders-part-1.csv`, `orders-part-2.csv` und `orders-part-3.csv` aufzuteilen. Die Teildateien enthalten 1.000, 1.000 und 500 Datenzeilen. Jede enthält zusätzlich die ursprüngliche Kopfzeile und lässt sich einzeln importieren. Wenn Ihr Importprogramm die Kopfzeile mitzählt, ziehen Sie vor der Aufteilung eine Zeile vom Limit ab.

## Kopfzeilen, mehrzeilige Zellen und Dateiformate

Der erste Datensatz bildet die Kopfzeile. Das Tool liest Leerzeilen nach den CSV-Regeln ein und behält Zeilenumbrüche in Feldern bei, die in Anführungszeichen stehen. So bleibt eine mehrzeilige Lieferadresse oder Notiz in derselben Datenzeile. Werte wie `00123` bleiben als Text unverändert, auch wenn ein Tabellenprogramm sie später als Zahlen anzeigt.

Bei UTF-8-Dateien und UTF-16-Dateien mit Byte Order Mark (BOM) bleiben Trennzeichen und Zeichenkodierung der Quelldatei erhalten. Die CSV-Datei wird im Browser verarbeitet und das ZIP-Archiv dort erstellt. Mit dem [CSV-Editor](../csv-editor/) können Sie die Spaltenüberschriften prüfen oder einen langen Datensatz bearbeiten. Um die Teile wieder zusammenzufügen, verwenden Sie [CSV-Dateien zusammenführen](../merge-csv-files/) und behalten Sie die numerische Dateireihenfolge bei.

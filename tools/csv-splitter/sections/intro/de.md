## So teilen Sie eine CSV-Datei nach Zeilen auf

Teilen Sie eine CSV-Datei auf, wenn Ihr Importprogramm nur eine bestimmte Anzahl von Zeilen pro Datei akzeptiert. Wählen Sie eine CSV-Datei aus oder legen Sie sie im Tool ab. Geben Sie die Obergrenze unter **Datenzeilen pro Datei** ein und klicken Sie auf **CSV aufteilen**. Laden Sie die ZIP-Datei herunter und entpacken Sie sie. Importieren Sie anschließend die nummerierten CSV-Dateien der Reihe nach.

## Beispiel mit 2.500 Datenzeilen

Geben Sie 1.000 als Zeilenlimit ein, um `orders.csv` in `orders-part-1.csv`, `orders-part-2.csv` und `orders-part-3.csv` aufzuteilen. Die Teildateien enthalten 1.000, 1.000 und 500 Datenzeilen. Jede enthält zusätzlich die ursprüngliche Kopfzeile und lässt sich einzeln importieren. Wenn Ihr Importprogramm die Kopfzeile mitzählt, ziehen Sie vor der Aufteilung eine Zeile vom Limit ab.

## Kopfzeilen, mehrzeilige Zellen und Dateiformate

Der erste Datensatz bildet die Kopfzeile. Das Tool liest Leerzeilen nach den CSV-Regeln ein und behält Zeilenumbrüche in Feldern bei, die in Anführungszeichen stehen. So bleibt eine mehrzeilige Lieferadresse oder Notiz in derselben Datenzeile. Werte wie `00123` bleiben als Text unverändert, auch wenn ein Tabellenprogramm sie später als Zahlen anzeigt.

Bei UTF-8-Dateien und UTF-16-Dateien mit Byte Order Mark (BOM) bleiben Trennzeichen und Zeichenkodierung der Quelldatei erhalten. Die CSV-Datei wird im Browser verarbeitet und das ZIP-Archiv dort erstellt. Mit dem [CSV-Editor](../csv-editor/) können Sie die Spaltenüberschriften oder den Dateiinhalt vor dem Aufteilen prüfen. Mit [CSV-Dateien anhand einer Spalte zusammenführen](../join-csv-files/) können Sie Tabellen über übereinstimmende Werte in einer Spalte verbinden.

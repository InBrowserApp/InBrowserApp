## CSV in Parquet umwandeln

Ziehen Sie eine UTF-8-kodierte CSV-Datei in den Ablagebereich oder klicken Sie auf **CSV-Datei auswählen**. Der Konverter erkennt gängige Trennzeichen wie Kommas, Semikolons, Tabulatoren und senkrechte Striche. Im Menü **Trennzeichen** können Sie die Auswahl korrigieren. Lassen Sie die Kopfzeilenoption aktiviert, um die erste Zeile als Spaltennamen zu verwenden. Wenn die erste Zeile bereits Daten enthält, deaktivieren Sie die Option. Mit der Beispieldatei können Sie die Konvertierung ohne eigene Daten ausprobieren.

Prüfen Sie die Spaltentypen und Beispielwerte und wählen Sie **Parquet herunterladen**. Sie erhalten eine Apache-Parquet-Datei mit Snappy-Komprimierung. Sie können sie mit DuckDB abfragen oder in Python mit pandas und PyArrow einlesen. Parquet speichert die Daten spaltenweise. Dadurch können Analysewerkzeuge gezielt die Spalten lesen, die eine Abfrage benötigt.

## Spaltentypen und führende Nullen

CSV speichert Werte als Text. Der Konverter prüft alle Datenzeilen und schlägt für jede Spalte einen Parquet-Typ vor. Unterstützt werden Text, 64-Bit-Ganzzahlen mit Vorzeichen, Gleitkommazahlen mit doppelter Genauigkeit, boolesche Werte (`true` oder `false`) und Datumsangaben im ISO-Format (`YYYY-MM-DD`). Leere Felder und fehlende Zellen werden als `null` gespeichert. Sie können den Spaltentyp auf **Text** setzen oder einen anderen verfügbaren Typ auswählen, der zu den Werten passt.

Ziffernfolgen mit führenden Nullen erhalten standardmäßig den Typ **Text**. Behalten Sie diesen Typ für Postleitzahlen, Produktcodes und Kundennummern bei, damit zum Beispiel `00123` unverändert bleibt. Als Ganzzahl wird derselbe Wert als `123` gespeichert. Gleitkommazahlen mit doppelter Genauigkeit können Dezimalwerte runden. Wenn die ursprüngliche Schreibweise wichtig ist, speichern Sie diese Werte als **Text**.

## Lokale Verarbeitung und Parquet in CSV umwandeln

Ein Hintergrund-Worker liest und konvertiert die Datei direkt in Ihrem Browser. Es wird nichts hochgeladen. Die maximale Dateigröße hängt vom verfügbaren Arbeitsspeicher des Browsers ab. Im verlinkten Parquet-Betrachter können Sie das Ausgabeschema prüfen, die Zeilen durchsehen und die gesamte Parquet-Datei als CSV exportieren.

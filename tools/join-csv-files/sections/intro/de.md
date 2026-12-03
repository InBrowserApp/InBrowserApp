## Zwei CSV-Dateien anhand einer Spalte zusammenführen

Öffnen Sie beide CSV-Dateien und wählen Sie jeweils die Spalte für den Abgleich. Die Überschriften können unterschiedlich sein, zum Beispiel `SKU` in einer Preisliste und `Product code` in einem Bestandsexport. Tragen Sie die Spaltenüberschriften in die erste ausgefüllte Zeile beider Dateien ein. Wählen Sie **Dateien zusammenführen**, um die Datensätze zu kombinieren.

Der Abgleich verwendet die exakten Werte der ausgewählten Spalten. So sind `0012` und `12` unterschiedliche Schlüssel. Leere Schlüssel bleiben ohne Treffer. Probieren Sie das Preis- und Bestandsbeispiel aus: Es zeigt ein Produkt mit passendem Bestandsdatensatz, ein Produkt ohne Bestandsdatensatz und einen Bestand für ein Produkt, das in der Preisliste fehlt.

## Treffer behalten und fehlende Zeilen finden

Die Ansicht **Mit Treffer** zeigt zusammengeführte Zeilen mit erfolgreichem Abgleich. **Nur erste Datei** und **Nur zweite Datei** zeigen Datensätze ohne Treffer in der jeweils anderen Datei. **Alle Zeilen** enthält sowohl Treffer als auch Datensätze ohne Treffer. Der Download verwendet die aktuelle Ansicht und enthält alle ihre Zeilen, auch wenn die Vorschau nur die ersten zeigt.

Der Bericht fasst die Abgleichspalten zu einer Schlüsselspalte zusammen und ergänzt einen Abgleichstatus. Er behält die übrigen Spalten beider Dateien bei und vergibt für doppelte Überschriften eindeutige Namen. Ist ein Schlüssel mehrfach vorhanden, erhält jedes passende Paar eine Zeile. So ergeben eine Preiszeile und zwei Bestandszeilen zur selben SKU zwei zusammengeführte Zeilen.

## CSV in einer Tabellenkalkulation verwenden

Der Download ist eine UTF-8-CSV-Datei, die sich in Excel, Google Sheets oder LibreOffice importieren lässt. Importieren Sie Kennungsspalten als Text, wenn führende Nullen erhalten bleiben sollen. Beide Eingabedateien werden in Ihrem Browser verarbeitet.

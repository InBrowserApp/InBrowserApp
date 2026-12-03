## Zwei Excel- oder CSV-Dateien anhand eines Schlüssels vergleichen

Öffnen Sie die ältere Version als Originaldatei und die neuere als aktualisierte Datei. Sie können zwei Excel-Arbeitsmappen, zwei CSV-Dateien oder je eine Datei beider Formate vergleichen. Hat eine Arbeitsmappe mehrere Arbeitsblätter, wählen Sie das gewünschte Blatt aus. Tragen Sie die Spaltennamen in die erste ausgefüllte Zeile jedes Blatts oder jeder CSV-Datei ein.

Wählen Sie in jeder Datei eine Schlüsselspalte, etwa SKU, Bestellnummer oder Kunden-ID. Die beiden Schlüsselspalten können unterschiedlich heißen. Jeder Datensatz benötigt innerhalb seiner Datei einen eindeutigen, nicht leeren Schlüssel. Das Tool gleicht Schlüssel genau wie geschrieben ab: `0012` und `12` sind verschieden, und die Sortierung der Dateien spielt keine Rolle.

## Unterschiede lesen und exportieren

Ein hinzugefügter Datensatz steht nur in der aktualisierten Datei, ein entfernter nur in der Originaldatei. Bei zugeordneten Datensätzen zeigt der Bericht für jedes geänderte Feld den ursprünglichen und den aktualisierten Wert. Die Zusammenfassung zählt Datensätze: Drei geänderte Felder in einem Datensatz zählen daher als eine Änderung.

Probieren Sie das Preislistenbeispiel aus, um eine Preisänderung, eine ausgelaufene SKU und ein neues Produkt zu sehen. Filtern Sie die Vorschau nach Änderungsart oder laden Sie den vollständigen CSV-Bericht herunter. Öffnen Sie den Bericht in Excel, Google Sheets oder LibreOffice und filtern Sie nach Änderung, Schlüssel oder Spalte.

## Was verglichen wird

Felder werden anhand ihrer Spaltenüberschriften zugeordnet. Ein nicht leerer Wert in einer Spalte, die nur in einer Version vorhanden ist, erscheint ebenfalls im Bericht. Excel-Zellen werden anhand ihrer angezeigten Werte verglichen, einschließlich gespeicherter Formelergebnisse. Verwenden Sie in beiden Versionen dieselben Einheiten und Zahlenformate für einen konsistenten Vergleich. Die Dateien werden lokal in Ihrem Browser gelesen.

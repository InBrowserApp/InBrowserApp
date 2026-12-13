## Excel-Blätter in separate Dateien aufteilen

Wählen Sie eine lokale `.xlsx`-Arbeitsmappe. Prüfen Sie Blattnamen und verwendete Bereiche und wählen Sie die benötigten Register. Ein ausgewähltes Register wird als einzelne XLSX-Datei heruntergeladen. Mehrere Register ergeben ein ZIP mit einer separaten Arbeitsmappe pro Blatt. Die Auswahl von January und February erzeugt beispielsweise `January.xlsx` und `February.xlsx`.

Jede Datei enthält ein sichtbares Arbeitsblatt mit seinem ursprünglichen Registernamen. Das Tool passt Dateinamen mit reservierten Zeichen oder kollidierenden Namen an. Ihre ursprüngliche Arbeitsmappe bleibt unverändert auf Ihrem Gerät.

## Was geschieht mit Formeln?

Jede neue Arbeitsmappe enthält die gespeicherten Zellwerte. Eine Formel mit Bezug auf ein anderes Register behält ihr zuletzt gespeichertes Ergebnis, sodass Sie eine Zusammenfassung ohne das Quellblatt teilen können. Die Formel selbst wird entfernt. Der Browser berechnet die Arbeitsmappe nicht neu. Fehlen Ergebnisse, bleiben diese Zellen leer. Berechnen und speichern Sie in Excel neu, bevor Sie die Datei aufteilen, wenn Werte aktualisiert werden müssen.

## Was vor dem Teilen zu prüfen ist

Anfangs sind nur sichtbare Arbeitsblätter ausgewählt. Ein ausgeblendetes oder vollständig ausgeblendetes Blatt wird sichtbar, wenn Sie es exportieren. **Ausgeblendete Zeilen und Spalten werden einbezogen.** Prüfen Sie die exportierten Daten einschließlich gespeicherter Ergebnisse anderer Blätter, bevor Sie sie versenden.

Text, Zahlen, Datumswerte, gängige Zahlenformate und verbundene Zellen bleiben erhalten. Farben, Schriftarten, Diagramme, Bilder, Kommentare, Links und Arbeitsmappeneinstellungen werden ausgelassen. Das Tool akzeptiert unverschlüsselte XLSX-Arbeitsmappen. Verwenden Sie für eine ältere Datei zuerst [XLS in XLSX](../xls-to-xlsx-converter/).

Um eine CSV pro Blatt zu exportieren, nutzen Sie den [Tabellendaten-Exporter](../spreadsheet-data-export/). Um eine Tabelle nach Zeilenanzahl oder Größe aufzuteilen, verwenden Sie den [CSV-Splitter](../csv-splitter/).

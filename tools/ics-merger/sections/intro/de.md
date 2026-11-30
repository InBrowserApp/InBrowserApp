## ICS-Kalenderdateien zusammenführen

Fügen Sie eine oder mehrere `.ics`-Dateien aus Google Kalender, Apple Kalender, Outlook oder einer anderen Kalender-App hinzu. Prüfen Sie die Anzahl der Einträge pro Datei und laden Sie dann eine gemeinsame ICS-Datei herunter. Wenn Ihre App ein ZIP-Archiv exportiert hat, entpacken Sie es zuerst und wählen Sie die enthaltenen Kalenderdateien aus. Am Beispiel sehen Sie, wie der aktuelle Termin das Exemplar aus einem älteren Export ersetzt.

## So behandelt das Werkzeug doppelte und aktualisierte Termine

Das Werkzeug gleicht Termine anhand ihrer eindeutigen Kennung (UID) ab. Bei einem wiederkehrenden Termin berücksichtigt es zusätzlich die Kennung des geänderten Einzeltermins. Die Fassung mit der höchsten Revisionsnummer bleibt erhalten. Bei gleicher Revisionsnummer entscheidet der spätere Änderungszeitpunkt oder Zeitstempel. Bei vollständigem Gleichstand bleibt die erste Fassung in der Dateireihenfolge erhalten. Termine mit gleichem Titel können getrennt bleiben. Ein geänderter Einzeltermin bleibt von seiner Terminserie getrennt.

## Kalenderdaten und Uhrzeiten beibehalten

Der neue Kalender übernimmt ganztägige Termine, Wiederholungsregeln, geänderte Einzeltermine, Erinnerungen und die eingebetteten Zeitzonendefinitionen der gespeicherten Einträge. Wenn zwei übernommene Einträge unterschiedliche Definitionen derselben Zeitzone verwenden, entfernen Sie vor dem Download eine der betreffenden Dateien. So bleiben die Ortszeiten der Termine erhalten.

## Den zusammengeführten Kalender importieren

Wählen Sie in Google Kalender **Einstellungen → Importieren & Exportieren** oder in Apple Kalender **Ablage → Importieren**. Wenn Sie den Kalender zuerst prüfen möchten, öffnen Sie ihn im [Betrachter für ICS-Kalenderdateien](../ics-calendar-viewer/). Das Werkzeug erstellt die Datei auf Ihrem Gerät. Die ursprünglichen Kalender bleiben unverändert.

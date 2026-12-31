## Google Tasks nach Excel oder Google Tabellen exportieren

Hebe in [Google Datenexport](https://takeout.google.com/) die Auswahl aller Produkte auf, wähle Google Tasks aus und erstelle einen Export. Lade das Archiv herunter und entpacke es. Öffne hier die Datei `Tasks.json` aus dem Ordner Tasks. Prüfe die Vorschau und lade die CSV-Datei herunter. Die Umwandlung läuft in deinem Browser ohne Zugriff auf dein Google-Konto.

## So erscheinen Listen und Unteraufgaben in der Tabelle

Jede Aufgabe erhält eine eigene Zeile in der Reihenfolge der Quelldatei. Ist etwa „Raum buchen“ eine Unteraufgabe von „Workshop planen“, erscheinen beide in der Tabelle. In der Zeile der Unteraufgabe steht „Workshop planen“ in der Spalte `Parent task`. Die ID der übergeordneten Aufgabe wird nur innerhalb derselben Liste abgeglichen. Fehlt diese Aufgabe oder ist ihre ID nicht eindeutig, bleibt der Titel leer. Die ID wird trotzdem exportiert.

Die CSV-Datei hat englische Spaltenüberschriften und behält Statuscodes wie `needsAction` und `completed` bei. Sie enthält auch erledigte Aufgaben sowie gelöschte oder ausgeblendete Einträge, sofern vorhanden. Über die Spalten `Deleted` und `Hidden` kannst du letztere herausfiltern. Einträge ohne Titel, Notizen und ID werden übersprungen.

## Fälligkeit und geplanter Beginn

Fälligkeit und geplanter Beginn können voneinander abweichen. Die CSV-Datei führt `Due` und `Scheduled start` getrennt auf. Als Beginn gilt der als aktuell gekennzeichnete Starttermin, sonst der erste verfügbare. Datumsangaben behalten ihre ursprüngliche Zeitzone. Die Datei ist eine Momentaufnahme. Wiederkehrende Erinnerungen werden nicht neu eingerichtet.

Importiere die CSV-Datei als UTF-8 und gib für ID- und Datumsspalten das Format Text an, damit sie nicht automatisch geändert werden. Vor möglichen Formeln steht ein Apostroph. Prüfe private Notizen vor dem Teilen im [CSV-Editor](/de/tools/csv-editor/) oder [wandle die CSV-Datei in XLSX um](/de/tools/csv-to-xlsx-converter/), um eine Excel-Arbeitsmappe zu erstellen.

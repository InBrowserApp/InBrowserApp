## Android-Nachrichten in eine Tabelle exportieren

Wähle die **XML-Datei mit Nachrichten** aus SMS Backup & Restore von SyncTech. Entpacke ZIP-Archive zuerst. Anruflisten, Telefondatenbanken und Screenshots haben andere Formate. Die lokale UTF-8-Datei darf bis zu 64 MiB groß sein und bis zu 100.000 Nachrichten enthalten.

Prüfe die Vorschau und lade die CSV herunter. Wähle beim Import UTF-8 und das Komma als Trennzeichen. Importiere Rufnummern und Zeitstempel als **Text**, damit führende Nullen, Pluszeichen und lange Zahlen erhalten bleiben. Du kannst die Datei auch im [CSV-Editor](/de/tools/csv-editor/) öffnen.

## Was steht in jeder Zeile?

Grundlage ist die [XML-Feldbeschreibung von SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Jede SMS und MMS erhält eine Zeile in der ursprünglichen Reihenfolge. Duplikate bleiben erhalten.

- `date_ms` enthält den ursprünglichen Zeitstempel in Millisekunden. Aus `1704067200000` wird in `date_utc` beispielsweise `2024-01-01T00:00:00.000Z`.
- `kind` unterscheidet SMS und MMS. In `box` steht der Android-Code, etwa 1 für empfangene Nachrichten, 2 für gesendete und 3 für Entwürfe. Bei `read` bedeutet 1 gelesen und 0 ungelesen.
- `address` und `contact_name` stammen aus dem Backup. Namen können fehlen. Nutze bei Gruppen-MMS die getrennten Spalten für Absender und Empfänger. Die Reihenfolge der Namen entspricht nicht unbedingt der der Adressen.

## Warum ist der Text einer MMS leer?

Die Klartextteile werden durch Zeilenumbrüche getrennt. Eine MMS mit nur einem Foto erhält eine Zeile ohne Text. Medien und Layoutdaten entfallen. Erstelle bei zu großen Dateien ein Backup ohne Medien oder mit weniger Unterhaltungen.

Die Verarbeitung erfolgt im Browser. Ein vorangestellter Apostroph schützt Zellen, die als Formel erkannt werden könnten. Bewahre die XML-Datei für eine Wiederherstellung auf und schütze die CSV wie deine Nachrichten.

## Gesicherte Android-Anrufliste anzeigen

Wähle in **SMS Backup & Restore** von SyncTech beim Sichern auch die Anrufliste aus. Kopiere die XML-Datei mit der Anrufliste auf dieses Gerät und öffne sie hier. Entpacke ZIP-Archive zuerst. Die XML-Datei muss in UTF-8 kodiert sein und darf bei maximal 32 MiB bis zu 100000 Anrufe enthalten. Für die separate Nachrichtendatei gibt es das Tool [SMS-Backup in CSV umwandeln](/de/tools/sms-backup-to-csv-converter/).

## Entgangene Anrufe finden oder die Gesprächsdauer ermitteln

Die neuesten Anrufe stehen oben. Suche nach einem Kontaktnamen oder einer Telefonnummer und wähle einen Anruftyp. So findest du etwa alle entgangenen Anrufe von einer bestimmten Nummer. Abgelehnte und blockierte Anrufe haben eigene Filter. Bei unterdrückter Rufnummer bleibt das Nummernfeld eventuell leer oder enthält in älteren Sicherungen einen negativen Code.

Anzahl und Gesamtdauer berücksichtigen alle Treffer, auch doppelte Einträge. Die Dauer wird in Stunden, Minuten und Sekunden angezeigt. Zwei ausgehende Anrufe von 90 und 45 Sekunden ergeben zusammen `00:02:15`. Die Summe beruht auf den gespeicherten Gesprächszeiten. Die Abrechnung deines Anbieters kann davon abweichen. Da die Uhrzeiten in UTC angezeigt werden, kann das Datum von dem auf deinem Telefon abweichen.

## Anrufliste für die Tabellenkalkulation exportieren

Lade die gefilterte Liste als CSV-Datei in UTF-8 herunter. Jede Zeile enthält den UTC-Zeitstempel, die ursprüngliche Unix-Zeit in Millisekunden, die Rufnummer, den Kontaktnamen, den Anruftyp samt Code, die Dauer in Sekunden und gegebenenfalls den Code für die Rufnummernanzeige. SIM-Kennungen und nachgewählte Ziffern werden ausgelassen. Die Ausgangsfelder findest du in der [Beschreibung der XML-Felder von SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/).

Importiere Rufnummern als Text, damit führende Nullen erhalten bleiben. Ein vorangestellter Apostroph schützt Zellinhalte, die als Formeln interpretiert werden könnten, etwa Nummern mit einem Pluszeichen am Anfang. Die Verarbeitung erfolgt in diesem Browser. Bewahre die heruntergeladene Datei vertraulich auf oder [schwärze sensible Spalten](/de/tools/csv-column-redactor/), bevor du sie weitergibst.

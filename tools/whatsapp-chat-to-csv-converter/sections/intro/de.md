## WhatsApp-Chat für Excel oder Google Sheets exportieren

Öffne auf Android den Einzel- oder Gruppenchat, tippe auf das Menü mit den drei Punkten und wähle **Mehr → Chat exportieren**. Tippe auf dem iPhone oben im Chat auf den Namen des Kontakts oder der Gruppe und wähle dann **Chat exportieren**. Wenn du nur die Nachrichten brauchst, wähle **Ohne Medien** und speichere die Datei an einem Ort, an dem du sie leicht wiederfindest. Eine Anleitung findest du im [WhatsApp-Hilfebereich](https://faq.whatsapp.com/1180414079177245/).

Prüfe die Vorschau und lade die CSV herunter. Wähle in Excel **Daten → Aus Text/CSV**, UTF-8 und das Komma als Trennzeichen. Importiere die CSV in Google Sheets als Datei. Importiere Absender und Nachricht als Text, damit Telefonnummern und führende Nullen erhalten bleiben.

## Was jede Zeile enthält

Die CSV hat vier feste Spaltennamen. Eine Nachricht von Alex am 14. Mai 2026 um 09:30 ergibt diese Werte.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Die Ortszeit aus dem Export bleibt erhalten. Die Auswahl für das Datumsformat erscheint nur, wenn die Reihenfolge von Tag und Monat aus dem Export nicht eindeutig hervorgeht. So kann `04/05/2026` den 4. Mai oder den 5. April meinen. Wähle in diesem Fall vor dem Download das Format des Telefons und vergleiche die ersten Zeilen mit dem ursprünglichen Chat.

Zeilenumbrüche innerhalb einer Nachricht bleiben in einer Zelle. Bei Systemmeldungen ohne Absender bleibt die Absenderzelle leer. Text, der eine Tabellenformel auslösen könnte, erhält ein führendes Apostroph. Mit dem [CSV-Editor](../csv-editor/) kannst du die Zeilen prüfen oder vor dem Teilen [Spalten schwärzen](../csv-column-redactor/).

## Welche Dateien kann ich umwandeln?

Verarbeite jeweils eine exportierte Unterhaltung. Ein ZIP kann Medien enthalten, aber der Konverter liest nur den Chattext. Verweise auf Anhänge bleiben Text. Verschlüsselte Backups und gelöschte Nachrichten lassen sich nicht öffnen oder wiederherstellen. Ungewöhnliche Zeitstempel und eingefügte Nachrichtenköpfe können die Gruppierung der Zeilen beeinflussen.

Die Umwandlung läuft im Browser. Die heruntergeladene Datei kann private Nachrichten und Telefonnummern enthalten. Zum Durchsuchen oder Drucken eines Ausschnitts öffne den [WhatsApp-Chat-Betrachter](../whatsapp-chat-viewer/).

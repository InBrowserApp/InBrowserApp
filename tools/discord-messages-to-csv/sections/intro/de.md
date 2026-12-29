## Discord-Nachrichten in eine Tabelle exportieren

Fordere deine Daten in Discord unter **Daten & Privatsphäre** einschließlich Nachrichten an. Lade die ZIP aus der Discord-E-Mail herunter. Der [Discord-Leitfaden](https://support.discord.com/hc/de/articles/360004957991) erklärt Anfrage und Ordnerstruktur. Wähle die ZIP oder öffne die `messages.json` eines Kanals. Prüfe die Vorschau und lade die UTF-8-CSV herunter. Die Dateien bleiben im Browser; der Konverter meldet sich nicht bei Discord an und öffnet keine Anhangslinks.

## Inhalt jeder CSV-Zeile

Das Paket enthält deine gesendeten Server-, Gruppen- und Direktnachrichten, aber keine gelöschten Nachrichten oder Antworten anderer. Zeitstempel, Text und Zeilenumbrüche bleiben erhalten; Anhangslinks können ablaufen. `Messages/c123456789012345678/messages.json` liefert Kanal-ID `123456789012345678`; bei einer einzelnen JSON-Datei bleibt sie leer. Importiere beide ID-Spalten in Excel oder Google Sheets als **Text**, um Rundungen zu vermeiden. Ein Apostroph schützt Zellen, die mit Formelzeichen beginnen.

## Grenzen und Datenschutz

Verwende das aktuelle JSON-Format; alte Pakete mit nur CSV-Transkripten werden nicht unterstützt. Grenzen: 512 MiB pro ZIP oder insgesamt, 32 MiB pro Nachrichtendatei und 500.000 Nachrichten. Die CSV kann private Gespräche und Links enthalten. Prüfe sie im [CSV-Editor](../csv-editor/) oder [schwärze Spalten](../csv-column-redactor/) vor dem Teilen.

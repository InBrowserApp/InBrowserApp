## Wie exportiere ich einen Telegram-Chat als CSV?

Öffne die Unterhaltung in Telegram Desktop. Klicke auf die drei Punkte und wähle **Chatverlauf exportieren**. Stelle als Format JSON ein. Wenn du nur die Nachrichten brauchst, kannst du Medien abwählen. Öffne dann hier die Datei `result.json`.

Enthält der Kontoexport unter `chats.list` mehrere Chats, wähle einen davon aus. Vorschau und Download enthalten nur diesen Chat. Du kannst die UTF-8-Datei im [CSV-Editor](/de/tools/csv-editor/) öffnen oder [in Excel umwandeln](/de/tools/csv-to-xlsx-converter/).

## Was steht in einer Zeile?

Telegram kann formatierten Text in mehrere Teile zerlegen. Aus `["Meet at ", {"type":"bold","text":"10"}]` wird zum Beispiel `Meet at 10` in einer Zelle. Zeilenumbrüche und sichtbare Linktexte bleiben erhalten. Die CSV enthält keine Formatierung. Verlinkte Dateien werden nicht heruntergeladen.

Jede Zeile enthält Chat-ID, Nachrichten-ID, Datum, Absender und Text sowie gegebenenfalls die ID der beantworteten Nachricht und Medienpfade. Bei Systemereignissen stehen die handelnde Person und die Aktion in eigenen Feldern. Bei Fotos ohne Bildunterschrift kann das Textfeld leer bleiben. Das Datum wird ohne Zeitzonenumrechnung übernommen.

## Warum werden Einträge übersprungen?

Einträge ohne Nachrichten-ID, Datum oder erkennbaren Nachrichtentyp werden ausgelassen. Die Kontaktliste des Kontos wird nicht übernommen. Namen, IDs und Dateipfade können dennoch Personen identifizierbar machen. [Schwärze sensible Spalten](/de/tools/csv-column-redactor/) vor der Weitergabe. Werten, die eine Tabellenkalkulation als Formel ausführen könnte, wird ein Apostroph vorangestellt.

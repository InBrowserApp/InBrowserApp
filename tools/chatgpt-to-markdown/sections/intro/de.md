## ChatGPT-Verlauf in Markdown umwandeln

Fordere in ChatGPT unter **Einstellungen → Datenkontrollen → Daten exportieren** einen Datenexport an. Lade das Archiv aus der E-Mail herunter, sobald es bereit ist. Öffne hier das ZIP oder entpacke es und wähle `conversations.json`. Wenn der Export in Dateien wie `conversations-000.json` und `conversations-001.json` aufgeteilt ist, wähle die JSON-Dateien gemeinsam aus.

Suche eine Konversation nach Titel. Kopiere ihr Markdown oder speichere eine einzelne **.md**-Datei. Der ZIP-Download enthält **alle lesbaren Konversationen** aus den geöffneten Dateien, auch bei aktiver Suche. Jede Notiz erhält eine Nummer im Dateinamen, damit Chats mit gleichem Titel getrennt bleiben.

## Inhalt der Notizen

Jede Notiz beginnt mit dem Titel der Konversation und enthält danach Überschriften für deine Nachrichten und die Antworten von ChatGPT. Markdown-Listen, Links und Codeblöcke im Nachrichtentext bleiben erhalten. Die Vorschau zeigt Klartext, damit Links und eingebettete Bilder hier nicht geladen werden. Prüfe vertrauliche Inhalte und externe Links, bevor du eine Notiz in einer anderen App öffnest oder teilst.

Das Bearbeiten einer Frage oder erneute Generieren einer Antwort kann mehrere Zweige erzeugen. Wenn du etwa zwei Versionen einer Reiseroute angefordert hast, folgt die Notiz dem beim Export ausgewählten Zweig. Sie führt die Versionen nicht zusammen. Fehlt die aktive Nachricht, akzeptiert der Konverter einen einzelnen eindeutigen Pfad. Unterbrochene Ketten, mehrdeutige Chats und Konversationen ohne sichtbaren Text werden als übersprungen gezählt.

## Grenzen des Exports

Der Konverter liest Text von Nutzer und Assistent. Versteckte Nachrichten, Tool-Aufrufe, Anhänge und Bilddaten fehlen. Einige ChatGPT-Zitatmarkierungen können als Text erhalten bleiben. Bewahre das Originalarchiv auf, wenn du die Dateien oder alternative Antworten benötigst.

Jede JSON-Datei darf bis zu 64 MiB groß sein, pro Auswahl gelten 256 MiB Konversations-JSON und 10.000 Konversationen. Liegt ein ZIP in einem anderen ZIP, suche die Konversationsdateien zuerst mit dem [Archivbetrachter](../archive-viewer/). Zum Drucken einer gespeicherten Notiz öffne sie im [Markdown-zu-PDF-Konverter](../markdown-to-pdf-converter/).

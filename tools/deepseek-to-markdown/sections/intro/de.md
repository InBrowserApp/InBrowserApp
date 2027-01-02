## Wie wandle ich einen DeepSeek-Export in Markdown um?

Öffne die ZIP-Datei aus deinem DeepSeek-Datenexport. Du kannst auch jeweils eine JSON-Datei öffnen. Wähle bei neueren Archiven eine Konversation in `chat_sessions`. Die Datei `chat_session_index.json` listet die Chats auf, enthält aber keine Nachrichten. Wähle bei älteren Exporten `conversations.json`.

Suche nach dem Titel und wähle eine Konversation, um den Markdown-Text in der Vorschau zu sehen. Kopiere ihn oder speichere eine einzelne **.md**-Datei. Über die ZIP-Schaltfläche lädst du auch bei aktiver Suche **alle lesbaren Konversationen** herunter. Nummerierte Dateinamen halten Notizen mit gleichem Titel auseinander.

## Welche Antworten enthält eine Notiz?

Am Anfang steht der Titel der Konversation, gefolgt von Überschriften für deine Fragen und die Antworten von DeepSeek. Listen und Begrenzungen von Codeblöcken bleiben erhalten. Denkblöcke, Websuchergebnisse, Werkzeugaufrufe und Anhänge entfallen.

Hast du nach zwei Varianten eines Reiseplans gefragt, erscheint nur der im Export ausgewählte Zweig. Der Konverter folgt von `current_message_id` oder `current_node` aus den Verweisen auf übergeordnete Nachrichten. Ohne Auswahl muss der Verlauf eindeutig sein. Mehrdeutige oder unterbrochene Verläufe und Konversationen ohne lesbaren Text werden übersprungen. Bewahre das Originalarchiv für alternative Antworten und Dateien auf.

## Grenzen und Datenschutz

Die Verarbeitung erfolgt in deinem Browser. Jede JSON-Datei darf bis zu 64 MiB groß sein. Insgesamt sind 256 MiB an JSON-Daten und 10.000 Konversationen möglich. Enthält die ZIP-Datei ein weiteres Archiv, findest du die Chatdateien mit dem [Archivbetrachter](../archive-viewer/).

Die Vorschau lädt keine externen Bilder oder verlinkten Inhalte. Prüfe vertrauliche Angaben und externe Verweise, bevor du eine Notiz teilst oder in einer anderen App öffnest. Für eine Druckversion nutze den [Markdown-zu-PDF-Konverter](../markdown-to-pdf-converter/).

## Claude-Export in Markdown umwandeln

Öffne Claude im Web oder auf dem Desktop und fordere unter **Einstellungen → Datenschutz** einen Datenexport an. Lade das ZIP aus der E-Mail herunter, sobald es bereit ist. Öffne das ZIP hier oder entpacke es und wähle nur `conversations.json`. Claude-Code-Sitzungsprotokolle und geteilte Chatlinks haben ein anderes Format.

Falls du nur `manifest.json` erhältst, lade die ZIP-Dateien über die darin enthaltenen Links herunter. Öffne jedes ZIP einzeln und entpacke die fertigen Notizen in separate Ordner, damit gleichnamige Dateien erhalten bleiben.

Suche nach einem Titel, wähle eine Konversation und kopiere ihr Markdown oder speichere eine **.md**-Datei. Das heruntergeladene ZIP enthält alle lesbaren Chats, auch bei aktiver Suche. Nummerierte Dateinamen unterscheiden Chats mit gleichem Titel. Für Obsidian entpacke das ZIP in einen Ordner deines Vaults.

## Was steht in jeder Notiz?

Eine Konversation namens „Gartenplan“ beginnt mit `# Gartenplan`. Deine Nachrichten und Claudes Antworten stehen unter eigenen Überschriften in der Reihenfolge des Exports. Listen, Zeilenumbrüche und Codeblöcke im Nachrichtentext bleiben erhalten. Mehrere Versionen einer Antwort können zusammen erscheinen; ein ausgewählter Zweig wird nicht rekonstruiert.

Textblöcke haben Vorrang vor dem älteren Klartextfeld, damit Antworten nicht doppelt erscheinen. Konversationen ohne lesbare Nachrichten werden übersprungen. Bewahre den Originalexport auf, wenn du Anhänge, Bilder, Tool-Aktivitäten oder andere Daten außerhalb des Texttranskripts benötigst.

## Datenschutz und Dateigrenzen

Die Verarbeitung erfolgt im Browser. Die Vorschau zeigt Markdown als Klartext und lädt keine verlinkten Bilder. Andere Apps können externe Links öffnen oder eingebettetes HTML darstellen. Prüfe private Details und Links vor dem Import oder Teilen.

Das Limit beträgt **64 MiB für das entpackte JSON** und **10.000 Konversationen**. Mit dem [Archivbetrachter](../archive-viewer/) findest du bei Bedarf das JSON. Für OpenAI-Exporte nutze [ChatGPT in Markdown](../chatgpt-to-markdown/). Zum Drucken kannst du die Notiz von [Markdown in PDF umwandeln](../markdown-to-pdf-converter/).

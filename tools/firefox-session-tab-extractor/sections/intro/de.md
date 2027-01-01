## Sitzungssicherung von Firefox finden

Wenn Firefox ohne deine Tabs startet, versuche zuerst **Chronik → Vorherige Sitzung wiederherstellen**. Hast du eine Sicherung und möchtest deine aktuellen Fenster behalten, kannst du die gespeicherten Adressen als Lesezeichen auslesen. Das Tool liest die ausgewählte Datei und lässt dein Firefox-Profil unverändert.

Gib am Computer in Firefox `about:support` ein und öffne den Profilordner. Suche in `sessionstore-backups` nach Dateien wie `recovery.jsonlz4`, `recovery.baklz4` und `previous.jsonlz4`. Bei geschlossenem Firefox findest du im Profilordner möglicherweise auch `sessionstore.jsonlz4`. Kopiere die Dateien vor dem nächsten Firefox-Start an einen sicheren Ort, da neuere Sitzungen die Sicherungen überschreiben können.

## Welche Tabs werden ausgelesen?

Wähle eine der Kopien oder eine unkomprimierte Firefox-Sitzung im JSON-Format. Die Vorschau zeigt bis zu 20 Tabs. Jedes gespeicherte Fenster erhält einen nummerierten Ordner wie `Firefox 1`. Hast du in einem Tab A, B und C besucht und bist dann zu B zurückgekehrt, erscheint nur B. Zwei Tabs mit B ergeben zwei Lesezeichen.

Der Export übernimmt HTTP- und HTTPS-Links in der Reihenfolge der Tabs. Interne Seiten, lokale Dateien und URLs mit eingebetteten Anmeldedaten werden übersprungen. Geschlossene Tabs und Fenster, private Fenster und die übrige Chronik jedes Tabs bleiben außen vor. Die HTML-Datei kann weder Anmeldungen noch Formulare oder Tab-Gruppen wiederherstellen.

## Gefundene Seiten öffnen

Lade `bookmarks.html` herunter. Öffne in Firefox **Lesezeichen verwalten → Importieren und Sichern → Lesezeichen von HTML importieren**. Der Import fügt Lesezeichen hinzu. Beim zweiten Import entstehen Duplikate. Bewahre die Sicherung und die HTML-Datei vertraulich auf, da Seitentitel und URLs persönliche Informationen enthalten können.

Eine Datei aus `bookmarkbackups` enthält gespeicherte Lesezeichen statt offener Tabs. Verwende dafür den [Konverter für Firefox-Lesezeichen](/de/tools/firefox-bookmarks-to-html-converter/). Für eine Tabelle mit den gefundenen Links kannst du die heruntergeladene HTML-Datei mit [Lesezeichen in CSV umwandeln](/de/tools/bookmarks-to-csv-converter/) verarbeiten.

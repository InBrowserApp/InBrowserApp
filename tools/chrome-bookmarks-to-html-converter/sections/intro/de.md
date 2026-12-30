## Aus einer Browsersicherung eine Importdatei erstellen

Mit einer Kopie deines alten Chrome- oder Edge-Profils kannst du Lesezeichen übertragen, ohne das Profil zu öffnen. Wähle eine Datei namens `Bookmarks` oder `Bookmarks.bak`, prüfe die Vorschau und lade `bookmarks.html` herunter. Die Umwandlung läuft lokal.

### Welche Datei brauche ich?

- Arbeite mit einer Kopie. Suche in einem Chromium-Profilordner wie `Default` oder `Profile 1` die Datei `Bookmarks` ohne Endung. Im laufenden Browser findest du den Profilpfad unter `chrome://version` oder `edge://version`.
- Falls `Bookmarks.bak` vorhanden ist, kann sie einen älteren Stand enthalten. Öffne beide Dateien einzeln zum Vergleich. Nur noch vorhandene Links aus der gewählten Datei lassen sich wiederherstellen.
- Einen HTML-Export kannst du direkt importieren. Für URL-Listen und Tabellen nutze den [Lesezeichen-HTML-Generator](../bookmarks-html-generator/).

### HTML importieren

Öffne im Zielbrowser die Lesezeichen- oder Favoritenverwaltung. Wähle den Import aus einer HTML-Datei und gib die heruntergeladene Datei an. Ein zweiter Import kann Duplikate erzeugen.

Ordnerstruktur und Linkreihenfolge bleiben erhalten. Derselbe Link in zwei Ordnern bleibt zweimal vorhanden. Nur HTTP- und HTTPS-Links werden übernommen. Ungültige Einträge, Browserbefehle, lokale Dateien und Links mit eingebettetem Benutzernamen oder Passwort entfallen. Bewahre die Datei sicher auf, da Titel und URLs private Informationen enthalten können. Für eine Tabelle kannst du die [Lesezeichen in CSV umwandeln](../bookmarks-to-csv-converter/).

## Firefox-Lesezeichen-Sicherung finden

Öffne im vorhandenen Firefox-Profil `about:support` und den Profilordner. Suche in `bookmarkbackups` nach einer Datei wie `bookmarks-2026-04-15_120_example.jsonlz4` und kopiere sie vorab. Auch eine manuelle `.json`-Lesezeichen-Sicherung funktioniert. Sitzungsdateien wie `recovery.jsonlz4` enthalten Tabs und sind nicht geeignet.

## Konvertieren und importieren

Wähle die Sicherung aus oder lege sie ab, prüfe Anzahl und Vorschau und lade das HTML herunter. Die Vorschau zeigt höchstens 20 Links; alle unterstützten Links einschließlich Duplikaten und ihrer Ordnerhierarchie bleiben erhalten.

Öffne in Firefox **Lesezeichen verwalten → Importieren und Sichern → Lesezeichen von HTML importieren**. Der [HTML-Import](https://support.mozilla.org/de/kb/import-bookmarks-html-file) fügt Lesezeichen hinzu; [Wiederherstellen](https://support.mozilla.org/de/kb/restore-bookmarks-from-backup-or-move-them) ersetzt die aktuelle Sammlung. Zweimaliges Importieren kann Duplikate erzeugen. Auch Chrome und Edge können HTML importieren.

## Inhalt und Datenschutz

Erhalten bleiben Ordnerreihenfolge, Titel, HTTP- und HTTPS-Adressen sowie gültige Erstellungsdaten. Trennlinien, interne Suchen, andere URL-Schemata und Links mit eingebetteten Zugangsdaten werden übersprungen; Schlagwörter, Schlüsselwörter und Symbole entfallen. Die Verarbeitung erfolgt lokal. Bewahre beide Dateien vertraulich auf: Adressen können persönliche Daten oder Zugriffstoken enthalten.

Für Tabellen nutze [Lesezeichen zu CSV](../bookmarks-to-csv-converter/) mit dem heruntergeladenen HTML. Für Chromium-Profildateien `Bookmarks` oder `Bookmarks.bak` nutze [Chrome-Lesezeichen zu HTML](../chrome-bookmarks-to-html-converter/).

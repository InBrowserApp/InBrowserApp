## YouTube-Abos in einen RSS-Reader übertragen

Wähle in Google Takeout „YouTube und YouTube Music“ und in der Liste der enthaltenen Daten die Abos aus. Erstelle den Export, lade das Archiv herunter und entpacke es. Öffne hier die Datei `subscriptions.csv`. Die Namen der Dateien und Ordner können je nach Kontosprache abweichen.

Verwende die ursprüngliche CSV-Datei mit den Spalten für Kanal-ID, Kanal-URL und Kanalname in dieser Reihenfolge. Das Tool liest die entpackte Datei lokal. Es meldet sich weder bei deinem Konto an noch lädt es deine Liste hoch oder ruft Kanalseiten ab.

## Kanäle auswählen und OPML herunterladen

Anfangs sind alle gültigen Kanäle ausgewählt. Suche nach Kanalname oder ID und entferne die Häkchen bei den Kanälen, die du auslassen möchtest. Für den Export weniger Kanäle leere das Suchfeld, wähle alle Treffer ab und markiere dann die gewünschten Kanäle. Deine Auswahl bleibt erhalten, wenn du die Suche änderst.

Lade die OPML-Datei herunter und importiere sie über die Importfunktion deines RSS-Readers. Die Feeds sind im Ordner „YouTube“ zusammengefasst. Im [OPML-Editor](../opml-editor/) kannst du sie umbenennen oder neu ordnen. Nimmt dein Reader einzelne Feed-URLs an, kopiere die ausgewählten Adressen. Jede Adresse steht in einer eigenen Zeile.

## Was passiert mit Duplikaten und fehlenden Kanälen?

Für jede eindeutige Kanal-ID entsteht eine Feed-URL der Form `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Der Konverter behält nur den ersten Eintrag pro ID, verwendet bei leerem Kanalnamen die ID als Namen und überspringt Zeilen ohne gültige ID. Er prüft nicht, ob der Kanal noch verfügbar ist.

Eine OPML-Datei enthält eine Liste deiner Abos, aber keine Videos. Dein YouTube-Konto bleibt unverändert. Für die Auswertung bereits angesehener Videos nutze [YouTube-Wiedergabeverlauf in CSV](../youtube-watch-history-to-csv/).

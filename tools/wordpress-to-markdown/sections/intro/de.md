## WordPress-Beiträge als Markdown exportieren

Öffne im WordPress-Dashboard **Werkzeuge → Export**. Wähle alle Inhalte, Beiträge oder Seiten aus und lade die Exportdatei herunter. WordPress nennt dieses XML-Format **WXR** (WordPress eXtended RSS). Entpacke ein ZIP-Archiv zuerst und öffne jeweils eine XML-Datei. Bei großen Websites kannst du die Beiträge nach Zeiträumen getrennt exportieren.

Suche nach einem Titel, um den Markdown-Quelltext eines Beitrags oder einer Seite zu sehen. Kopiere den Text, lade eine einzelne `.md`-Datei herunter oder speichere alle umgewandelten Dateien in einem ZIP-Archiv. Die Suche filtert nur die Vorschauauswahl.

## Was steht in jeder Datei?

Der YAML-Kopf enthält, soweit vorhanden, Titel, Inhaltstyp, ursprüngliche Titelform (Slug), Veröffentlichungsdatum, Kategorien und Schlagwörter. Aus einem Beitrag mit dem Slug `river-walk` kann zum Beispiel `1-river-walk.md` werden. Die vorangestellte Zahl unterscheidet Dateien mit gleichem Slug.

Überschriften, Listen, Hervorhebungen, Links und Code werden aus dem gespeicherten Inhalt übernommen. Aus der Überschrift `<h2>Route</h2>` wird `## Route`. Prüfe Shortcodes, individuelle Blöcke, Tabellen und eingebettete Inhalte von Hand. Der Konverter kann weder WordPress-Plugins ausführen noch ein Theme nachbilden.

## Was bleibt außerhalb des ZIP-Archivs?

Nur veröffentlichte Beiträge und Seiten ohne Passwortschutz werden übernommen. Entwürfe, private Beiträge, Anhänge und individuelle Inhaltstypen zählen als übersprungen. Kommentare, Passwörter und benutzerdefinierte Felder werden weggelassen.

Bildlinks verweisen weiterhin auf die ursprünglichen Speicherorte. Sichere die Medien separat, bevor du die Website abschaltest. Prüfe den Markdown-Text und die Links vor der Veröffentlichung oder dem Öffnen in einem Programm, das externe Bilder lädt. Nutze nach dem Verschieben von Dateien die [Prüfung lokaler Markdown-Links](/de/tools/markdown-local-link-checker/) oder für ein einzelnes HTML-Fragment den [HTML-zu-Markdown-Konverter](/de/tools/html-to-markdown-converter/).

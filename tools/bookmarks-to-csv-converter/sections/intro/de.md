## Lesezeichen für eine Tabelle exportieren

Öffne in Chrome den Lesezeichenmanager und wähle im Menü **Lesezeichen exportieren**. Öffne in Edge die Favoriten und wähle **Favoriten exportieren**. In der Firefox-Bibliothek findest du unter „Importieren und Sichern“ die Option **Lesezeichen nach HTML exportieren**. Eine JSON-Sicherung aus Firefox eignet sich dafür nicht.

Lege die UTF-8-kodierte HTML-Datei hier ab, prüfe die Vorschau und lade die CSV herunter. In Excel, Numbers oder Google Tabellen kannst du nach Ordnern sortieren und doppelte URLs finden. Der Browser liest die Datei lokal, ohne Seiten oder Symbole aufzurufen. Prüfe die CSV vor der Weitergabe auf private Links.

## Was steht in der CSV?

Jedes Web-Lesezeichen erhält eine Zeile in der ursprünglichen Reihenfolge. Die Spalten heißen `URL`, `Title`, `Folder` und `AddedUTC`. Für den Unterordner Standards im Ordner Work lautet der Pfad `Work/Standards`. Auf der obersten Ebene bleibt das Ordnerfeld leer. Wiederholte Adressen bleiben auch bei gleichem Titel erhalten.

In Ordnernamen wird `/` zu `~1` und `~` zu `~0`. Der Lesezeichen-Generator stellt die ursprünglichen Zeichen mithilfe der zusätzlichen Spalte `FolderEncoding` wieder her.

Der Konverter liest `ADD_DATE` als Unix-Zeit in Sekunden und gibt den Zeitpunkt in UTC aus. Fehlende Daten bleiben leer. Titel und Pfade, die eine Tabelle als Formel lesen könnte, erhalten einen vorangestellten Apostroph.

## Welche Einträge werden übersprungen?

Übernommen werden HTTP- und HTTPS-Links ohne eingebettete Anmeldedaten. Bookmarklets, lokale Dateien und Einstellungsseiten des Browsers entfallen. Leere Ordner und Trennlinien erzeugen keine Zeilen. Die Datei darf höchstens 20 MiB groß sein. Lange, häufig wiederholte Pfade können die Ausgabegrenze überschreiten.

Mit dem [Lesezeichen-HTML-Generator](/de/tools/bookmarks-html-generator/) erstellst du aus der bearbeiteten Tabelle eine Importdatei. Für Links aus normalen Webseiten gibt es den [HTML-Link-Extraktor](/de/tools/html-link-extractor/).

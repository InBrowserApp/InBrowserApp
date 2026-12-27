## Ein JSON-Array in eine HTML-Tabelle umwandeln

Fügen Sie ein Array aus Objekten ein oder öffnen Sie eine UTF-8-JSON-Datei. Jedes Objekt wird zu einer Zeile und jedes Feld zu einer Spaltenüberschrift. Wenn eine API-Antwort die Liste in einem Feld wie `data` enthält, suchen und kopieren Sie nur das Array mit dem [JSON-Formatierer](../json-formatter/).

Beispielsweise ergibt `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` zwei Zeilen und drei Spalten. Mayas Punktzahl bleibt `0`. Leos fehlende Punktzahl ergibt eine leere Zelle. Ein ausdrückliches `null` erscheint als Text. Lange numerische IDs behalten alle ihre Ziffern.

## Wie verschachtelte Felder zu Spalten werden

Bei aktivierter Erweiterung erzeugt `{"contact":{"city":"Oslo"}}` eine Spalte namens `contact.city`. Ein Punkt im Feldnamen erhält einen umgekehrten Schrägstrich, damit die beiden Pfade unterscheidbar bleiben. Schalten Sie die Erweiterung aus, um jedes verschachtelte Objekt als kompaktes JSON zu behalten. Arrays bleiben immer in einer Zelle.

## Tabelle kopieren oder Seite herunterladen

Prüfen Sie die Vorschau und kopieren Sie dann das `<table>`-Fragment in den HTML-Quelltext eines Berichts oder Blogbeitrags. Spaltenüberschriften verwenden `<th scope="col">`, damit Screenreader sie den Datenzellen zuordnen können. Der Konverter schreibt `A&B` als `A&amp;B`, behandelt Tags als Text und wandelt Zeilenumbrüche in `<br>` um. Das CSS Ihrer Website bestimmt das Aussehen.

Laden Sie die eigenständige HTML-Datei herunter, um sie direkt im Browser zu öffnen. Verwenden Sie für eine README-Datei [JSON zu Markdown-Tabelle](../json-to-markdown-table-converter/). Für Tabellenkalkulationszellen verwenden Sie [CSV zu HTML-Tabelle](../csv-to-html-table-converter/).

Die Umwandlung erfolgt lokal. Die Grenzen liegen bei 64 KiB UTF-8-Eingabe, 50 Spalten und 2.000 Datenzellen einschließlich leerer Zellen.

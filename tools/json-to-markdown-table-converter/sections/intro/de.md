## Ein JSON-Array in eine Markdown-Tabelle umwandeln

Füge ein Array von Objekten ein oder öffne eine UTF-8-JSON-Datei. Jedes Objekt wird eine Zeile. Auch später im Array gefundene Felder erhalten Spalten. Prüfe die Vorschau und kopiere Markdown in eine GitHub-README, ein Issue oder einen Pull Request. Du kannst auch eine `.md`-Datei herunterladen.

Beispielsweise erzeugt `[{"name":"Maya","score":0},{"name":"Leo"}]` zwei Zeilen mit `name` und `score`. Mayas Punktzahl ist `0`. Leos Zelle ist leer, weil das Feld fehlt. Ein ausdrückliches `null` erscheint als Text `null`. Große numerische IDs behalten ihre Ziffern.

## Verschachtelte Felder und Arrays

Bei aktivierter Erweiterung erzeugt `{"contact":{"city":"Oslo"}}` die Spalte `contact.city`. Ein Punkt in einem wörtlichen Schlüssel erhält einen umgekehrten Schrägstrich zur Unterscheidung vom verschachtelten Pfad. Deaktiviere die Erweiterung für kompaktes JSON. Arrays bleiben immer in einer Zelle.

Wenn die Antwort Datensätze in einem Feld wie `data` umschließt, kopiere nur dieses Array. Prüfe die Struktur zuerst mit dem [JSON-Formatierer](/de/tools/json-formatter/).

## Was geschieht mit Markdown-Zeichen?

Der Konverter maskiert senkrechte Striche und Formatierungszeichen, damit ein Wert wie `A|B` in einer Zelle bleibt. Zeilenumbrüche in Zeichenfolgen werden zu `<br>`. Die Vorschau zeigt die Daten. Darstellungsdetails wie automatische Links hängen vom Ziel ab. Mit dem [Markdown-Tabelleneditor](/de/tools/markdown-table-editor/) kannst du Ausrichtung oder einzelne Zellen ändern.

Die Verarbeitung bleibt im Browser. Die Eingabe ist auf 64 KiB, 50 Spalten und 2.000 Datenzellen einschließlich leerer Zellen begrenzt.

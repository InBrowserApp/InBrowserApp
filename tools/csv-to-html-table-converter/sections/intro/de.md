## Tabellenzellen in eine HTML-Tabelle umwandeln

Kopiere einen Bereich aus Excel oder Google Sheets und füge ihn hier ein. Du kannst auch eine UTF-8-CSV- oder TSV-Datei öffnen. Tabellenzellen verwenden meist Tabulatoren. Wenn die Vorschau einen Wert falsch aufteilt, wähle das Trennzeichen manuell. Kommas, Tabulatoren, Semikolons und senkrechte Striche werden unterstützt.

Der CSV-Datensatz `001,"Tea, green",4` enthält beispielsweise drei Felder. Die Anführungszeichen bewahren das Komma im zweiten Feld. Die führenden Nullen in `001` bleiben erhalten. Verwende zwei doppelte Anführungszeichen für ein wörtliches Anführungszeichen in einem zitierten Feld. Leere Zeilen werden übersprungen, leere Zellen zählen jedoch. Jeder Datensatz benötigt dieselbe Feldanzahl. Korrigiere ein fehlendes Feld im [CSV-Editor](/de/tools/csv-editor/).

## Aussagekräftige Überschriften erstellen

Verwende die erste Zeile für Spaltennamen und die erste Spalte für Zeilenbeschriftungen, wenn diese den Rest der Zeile kennzeichnen. Der Konverter ergänzt `scope="col"` oder `scope="row"` in den entsprechenden `<th>`-Zellen. Ein kurzer `<caption>` kann die Tabelle für Menschen mit Screenreader kennzeichnen, etwa „Cafépreise in Euro“. Siehe den [W3C-Leitfaden für Tabellen mit zwei Überschriften](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Code kopieren oder Seite speichern

**HTML kopieren** kopiert nur die Tabelle für eine Website oder ein CMS. **HTML herunterladen** speichert eine vollständige UTF-8-Seite. Die Vorschau verwendet die Stile dieser Website. Die erzeugte Tabelle hat keine eigene Gestaltung und kann daher das CSS deiner Seite übernehmen. Zeilenumbrüche in zitierten Feldern werden zu `<br>`; Text wie `<b>` wird maskiert und nicht als Markup interpretiert.

Die Umwandlung läuft im Browser. Die Eingabe ist auf 64 KiB, 2.000 Zellen und 50 Spalten begrenzt. Für eine GitHub-README verwende den [Markdown-Tabelleneditor](/de/tools/markdown-table-editor/).

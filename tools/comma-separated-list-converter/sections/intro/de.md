## Eine Spalte in eine kommagetrennte Liste umwandeln

Füge eine Spalte mit Produktcodes aus Excel oder Google Tabellen ein. Wähle für die Eingabe **Ein Eintrag pro Zeile** und für die Ausgabe **Komma (,)**. So werden die drei Zeilen `0012`, `0085` und `0012` zu `0012,0085,0012`. Reihenfolge, führende Nullen und doppelte Einträge bleiben erhalten.

Mit **Trennzeichen tauschen** kehrst du die Richtung um, ohne den ursprünglichen Text zu ersetzen. Wenn du die Einträge in einer Tabellenzeile auf mehrere Zellen verteilen möchtest, wähle **Tabulator** für die Ausgabe. Um in einer ganzen Tabelle Zeilen und Spalten zu vertauschen, nutze [CSV-Datei transponieren](/de/tools/csv-transposer/).

## Wie teile ich eine Liste auf, wenn Namen Kommas enthalten?

Wähle für die Eingabe **Komma (,)** und für die Ausgabe **Ein Eintrag pro Zeile**. Aus der Liste `"Lee, Sam",Robin` entstehen zwei Zeilen. In der ersten steht `Lee, Sam`, in der zweiten `Robin`. Setze das öffnende Anführungszeichen direkt an den Feldanfang. Kommt im Wert selbst ein doppeltes Anführungszeichen vor, schreibe es zweimal wie in `"Size ""M"""`.

Bei der Eingabe mit **Ein Eintrag pro Zeile** gelten auch Anführungszeichen als normaler Text. Bei anderen Trennzeichen erkennt der Konverter Felder in Anführungszeichen und führt die Zeilen in ihrer ursprünglichen Reihenfolge zusammen. Erstreckt sich ein solches Feld über mehrere Zeilen, wähle für die Ausgabe ein Trennzeichen wie das Komma, damit das Feld zusammenbleibt.

## Leere Einträge behalten oder entfernen

Standardmäßig entfernt der Konverter Leerzeichen vor und nach jedem Eintrag und überspringt leere Einträge. Um die Lücke in `A,,C` zu behalten, deaktiviere **Leere Einträge überspringen**. Sollen auch Einrückungen erhalten bleiben, deaktiviere zusätzlich **Leerzeichen vor und nach Einträgen entfernen**. Mit [Textzeilen sortieren](/de/tools/text-line-sorter/) kannst du Zeilen sortieren oder Duplikate entfernen.

Wenn du Text aus einer unbekannten oder unsicheren Quelle in eine Tabelle einfügst, formatiere die Zellen vorher als reinen Text. Manche Tabellenkalkulationen interpretieren Werte, die mit `=` beginnen, als Formeln.

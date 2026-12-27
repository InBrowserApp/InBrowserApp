## Eine Textspalte in einen regulären Ausdruck umwandeln

Fügen Sie pro Zeile einen Wert aus einer Tabelle, Keyword-Liste oder einem Bericht ein. Der Generator behandelt jeden Eintrag als wörtlichen Text. Er überspringt leere Zeilen, entfernt exakte Duplikate und behält unterschiedliche Groß- und Kleinschreibung bei. Deaktivieren Sie das Entfernen von Leerzeichen, wenn Leerzeichen am Anfang oder Ende wichtig sind. Die Liste bleibt in Ihrem Browser.

Filtern Sie damit einen Bericht nach mehreren Landingpages, finden Sie beliebige Produkt-IDs aus einer Menge oder gruppieren Sie Schreibvarianten einer Marke. Für eine einzelne kommagetrennte Zeile können Sie zuerst den [Listenkonverter](../comma-separated-list-converter/) verwenden, um jeden Eintrag in eine eigene Zeile zu setzen.

## So funktioniert das Muster

Probieren Sie das Beispiel mit `v1.2`, `C++` und `A|B` aus. Für vollständige Werte entsteht `^(?:v1\.2|C\+\+|A\|B)$`. Die nicht maskierten senkrechten Striche trennen Alternativen. Die Backslashes maskieren den Punkt, die Pluszeichen und den Strich in `A|B`, sodass sie wörtlich gelten. Die nicht erfassende Gruppe bindet beide Anker an alle Alternativen.

- **Vollständiger Wert** verwendet `^` und `$`. Das Muster findet `v1.2`, aber nicht `v1x2` oder `v1.20`.
- **Enthält** lässt beide Anker weg, sodass eine Suche `C++` in `Learn C++ today` finden kann.
- **Beginnt mit** behält nur `^`. Das eignet sich für Pfadpräfixe wie `/shop/`.
- **Endet mit** behält nur `$`. Das eignet sich für Erweiterungen wie `.pdf`.

Längere Einträge stehen zuerst, damit eine Suche nach `cat` und `catalog` das ganze Wort `catalog` finden kann. Die Musterlänge zählt UTF-16-Codeeinheiten einschließlich Maskierungen und Ankern.

## Wohin mit dem Ergebnis?

Kopieren Sie das Muster in ein Regex-Feld oder den [Regex-Tester](../regex-tester-replacer/). Die Ausgabe enthält keine umgebenden Schrägstriche oder Flags. Wählen Sie für Teilzeichenfolgen eine Suchfunktion im Zielprogramm. Ein Tool, das immer das gesamte Feld abgleicht, verlangt weiterhin eine vollständige Übereinstimmung. Groß- und Kleinschreibung und das Verhalten bei mehreren Zeilen hängen vom Zielprogramm ab.

Wenn Sie das Muster in eine Zeichenfolge im Quellcode einbetten, beachten Sie die Maskierungsregeln der Sprache. Ein wörtlicher Punkt ist beispielsweise `\.` in einem Regex-Feld und `"\\."` in einer JSON-Zeichenfolge. Manche Dienste begrenzen die Musterlänge; testen Sie bei Ablehnung einer langen Liste eine kleinere Menge.

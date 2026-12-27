## Leerzeichen bereinigen und Zeilenumbrüche behalten

Füge Text aus einer Webseite, einer PDF-Datei oder einer Tabelle ein. Standardmäßig entfernt das Werkzeug Leerzeichen am Anfang und Ende jeder Zeile und fasst mehrere gewöhnliche Leerzeichen zu einem zusammen. So wird `Grüner   Tee` zu `Grüner Tee`. Reihenfolge, Leerzeilen und der letzte Zeilenumbruch bleiben erhalten. Kopiere das Ergebnis oder lade es als UTF-8-Textdatei herunter. Der Text wird im Browser verarbeitet.

## Zellen bereinigen, ohne Spalten zu verschieben

Beim Kopieren eines Bereichs aus Excel oder Google Tabellen trennt die Zwischenablage Zellen meist durch Tabulatoren und Zeilen durch Umbrüche. Lass die Umwandlung von Tabulatoren ausgeschaltet, damit jede Zelle einzeln bereinigt wird. Zwei aufeinanderfolgende Tabulatoren markieren weiterhin eine leere Spalte. So passt das Ergebnis wieder in den ursprünglichen Bereich. Da die Daten als reiner Text verarbeitet werden, prüfe die Vorschau, wenn eine Zelle selbst Tabulatoren oder Zeilenumbrüche enthält.

Für einfachen Text mit durch Leerzeichen getrennten Wörtern wandle Tabulatoren um und lasse das Zusammenfassen von Leerzeichen aktiviert. Willst du nur die äußeren Leerzeichen entfernen, deaktiviere das Zusammenfassen und das Ersetzen geschützter Leerzeichen. Prüfe bei Code und Daten mit festen Feldbreiten die Einrückung und Ausrichtung in der Vorschau.

## Warum bleiben nach GLÄTTEN noch Leerzeichen übrig?

Die Excel-Funktion GLÄTTEN (TRIM) behandelt gewöhnliche Leerzeichen (`U+0020`). Webseiten verwenden zwischen Zahl und Einheit oft ein geschütztes Leerzeichen (`U+00A0`), damit beide in derselben Zeile stehen. Das Werkzeug kann dieses Zeichen und das schmale geschützte Leerzeichen (`U+202F`) vor dem Bereinigen ersetzen. Deaktiviere die Option, wenn du diesen Umbruchschutz brauchst.

Andere Zeichen wie Leerzeichen in voller Breite und Zeichen ohne Breite bleiben unverändert. Versteckte Zeichen findest du mit dem [Unicode-Unsichtbarzeichen-Prüfer](../unicode-invisible-character-checker/). Zum Verbinden umgebrochener Sätze nutze [Zeilenumbrüche entfernen](../remove-line-breaks/).

## Zwei Excel-Arbeitsmappen vergleichen

Wähle die ältere Datei unter **Ursprüngliche Arbeitsmappe** und die neuere Version unter **Aktualisierte Arbeitsmappe**. Der Vergleich beginnt automatisch. Er prüft gleichnamige Arbeitsblätter, auch ausgeblendete, und vergleicht Zellen an derselben Adresse. XLSX- und XLSM-Dateien können ohne Upload verwendet werden.

Filtere den Bericht nach Arbeitsblatt oder Änderungsart. Wähle **Vollständigen CSV-Bericht herunterladen**, um alle Unterschiede einschließlich der aktuell herausgefilterten zu exportieren. Die CSV-Datei trennt Formeln von gespeicherten Werten und stellt Formeltext ein Apostroph voran, damit Tabellenkalkulationen ihn als Text lesen.

## Formeländerung bei gleicher Summe finden

Probiere das Budgetbeispiel. In `Budget!B4` lautet die ursprüngliche Formel `=SUM(B2:B3)` und die aktualisierte `=B2+B3`. Beide ergeben `1500`, dennoch hat sich die Formel geändert. Bleibt eine Formel gleich, aber ihr gespeichertes Ergebnis ändert sich, meldet der Bericht eine Wertänderung. Eine Zelle mit beiden Änderungen wird einmal als Formeländerung gezählt.

Excel-Dateien können ein gespeichertes Ergebnis der letzten Berechnung enthalten. Dieses Tool liest es, ohne Formeln neu zu berechnen. Fehlt ein Ergebnis oder ist es veraltet, berechne die Arbeitsmappen in Excel neu und speichere sie, bevor du erneut vergleichst. Wenn Excel eine Formel einmal für einen Zellbereich speichert, kann Text wie `"Q1"` innerhalb der Formel fälschlich als Zellbezug erkannt werden. Prüfe unerwartete Änderungen solcher gemeinsamen Formeln in Excel.

## Was passiert, wenn Zeilen oder Arbeitsblätter verschoben werden?

Die Reihenfolge der Arbeitsblätter spielt keine Rolle. Ein umbenanntes Arbeitsblatt erscheint als entferntes und als hinzugefügtes Blatt. Jedes wird einmal aufgeführt. Das Tool vergleicht Zellen nur auf Blättern, die in beiden Dateien vorhanden sind. Das Einfügen einer Zeile kann viele Adressen ändern. Bei unterschiedlich sortierten Tabellen verwende [Excel- und CSV-Dateien vergleichen](../compare-excel-csv/), um Datensätze stattdessen anhand einer ID zuzuordnen.

## Was umfasst der Vergleich?

Der Bericht vergleicht gespeicherte Werte und ihre Typen, darunter Zahlen und Text, sowie Formelausdrücke. Anführungszeichen unterscheiden in der Vorschau Text von Zahlen. Datumswerte erscheinen als zugrunde liegende Excel-Seriennummern. Formatierung, Diagramme, Kommentare, Makros, Blattsichtbarkeit und Layoutänderungen werden nicht verglichen. Passwortgeschützte Dateien müssen zuerst entsperrt werden. Öffne eine Version im [XLSX-Betrachter](../xlsx-viewer/), um ihr Layout zu prüfen.

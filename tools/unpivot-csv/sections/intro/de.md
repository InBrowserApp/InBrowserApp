## Eine breite Tabelle in ein langes Format umwandeln

Monatliche Verkaufsberichte enthalten oft für jeden Monat eine eigene Spalte. Viele Diagramme, Datenbanken und Analysewerkzeuge benötigen eine einzelne Datums- und eine einzelne Wertspalte. Beim **Entpivotieren** werden die Kennungen für jeden Messwert wiederholt. Einzelne Datensätze bleiben erhalten, ohne zusammengezählt zu werden.

Füge einen Bereich aus Excel oder Google Tabellen ein oder öffne eine UTF-8-CSV- oder TSV-Datei. Verwende eine Kopfzeile mit einem eindeutigen Namen für jede Spalte. Markiere die beizubehaltenden Spalten, etwa Produkt und Filiale. Benenne die beiden neuen Spalten bei Bedarf um. Die Vorschau folgt zunächst der ursprünglichen Zeilen- und dann der ursprünglichen Spaltenreihenfolge.

## Beispiel mit zwei Monaten

Bei den Überschriften `Produkt,Jan,Feb` und der Zeile `Tee,12,9` behalte Produkt und nenne die neuen Spalten Monat und Umsatz. Die Ausgabezeilen lauten `Tee,Jan,12` und `Tee,Feb,9`. Zehn Produkte und zwölf Monatsspalten ergeben **120 Zeilen**, wenn leere Werte einbezogen werden.

Lass **Leere Werte überspringen** ausgeschaltet, um fehlende Messwerte zu erhalten. Ist die Option eingeschaltet, werden leere Zellen entfernt, Nullen bleiben erhalten. Importiere die heruntergeladene CSV-Datei für Kennungen mit führenden Nullen als Text in deine Tabellenkalkulation. Beim Export stellt das Werkzeug möglichen Formeln einen Apostroph voran.

## Wann sollte ich stattdessen transponieren oder pivotieren?

Mit dem [CSV-Transponierer](../csv-transposer/) vertauschst du die gesamten Zeilen- und Spaltenachsen. Mit dem [Pivot-Tabellen-Generator](../pivot-table-generator/) fasst du lange Datensätze nach Gruppen zusammen. Kopiere bei einer Excel-Arbeitsmappe zuerst den Bereich oder [exportiere das Arbeitsblatt als CSV](../spreadsheet-data-export/).

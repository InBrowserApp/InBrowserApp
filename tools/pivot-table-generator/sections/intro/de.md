## Pivot-Tabelle aus CSV erstellen

Füge Zellen aus Excel oder Google Tabellen einschließlich Kopfzeile ein oder öffne eine UTF-8-CSV- oder TSV-Datei. Gib jeder Spalte einen eindeutigen Namen. Sehen die Spalten falsch aus, wähle das Trennzeichen ausdrücklich. Für eine Arbeitsmappe [exportiere zuerst ein Blatt als CSV](/de/tools/spreadsheet-data-export/).

Wähle für einen Verkaufsbericht **Region** als Zeilen und **Artikel** als Spalten. Wähle **Summe** und **Menge** als Wert. Hat Region Nord zwei Teebestellungen über 2 und 5 Einheiten und eine Kaffeebestellung über 3, zeigt ihre Zeile 7 für Tee, 3 für Kaffee und insgesamt 10. Wähle **Zeilen zählen**, um stattdessen die drei Bestellungen zu zählen. Lass Spalten unbelegt für ein Ergebnis je Region.

## Summen und leere Zellen

Jede Gesamtsumme verwendet die ursprünglichen Datensätze. Eine Gruppe mit 2 und 4 und eine Gruppe mit nur 12 haben insgesamt den Mittelwert **6**, berechnet als `(2 + 4 + 12) / 3`. Der Mittelwert der beiden Gruppenmittel wäre fälschlich 7,5.

Zeilenzahlen enthalten Datensätze mit leeren Werten. Summe, Mittelwert, Minimum und Maximum überspringen leere Werte. Ein leeres Ergebnis bedeutet, dass keine Datensätze beitrugen. Null ist ein berechnetes Ergebnis. Leere Gruppenbeschriftungen bilden eine eigene Gruppe. Groß- und Kleinschreibung zählt; Gruppen erscheinen in der Reihenfolge ihres ersten Auftretens.

## Übersicht kopieren oder herunterladen

Wähle Dezimalpunkt oder -komma passend zu deinen Zahlen. Entferne zuvor Tausendertrennzeichen, Währungssymbole und Einheiten. Mittelwerte werden auf 12 signifikante Stellen gerundet. Kopiere die Tabelle als tabulatorgetrennten Text oder lade UTF-8-CSV herunter. Der Export enthält Werte ohne Formeln. Beschriftungen, die Formeln beginnen könnten, erhalten einen führenden Apostroph.

Deine Daten bleiben im Browser. Die Eingabegrenze beträgt 256 KiB, 100 Spalten und 50.000 Zellen. Bei zu vielen Gruppen nutze ein weniger detailliertes Feld oder filtere im [CSV-Editor](/de/tools/csv-editor/).

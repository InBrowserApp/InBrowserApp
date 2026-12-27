## CSV vor dem Import prüfen

Füge Zellen aus einer Tabellenkalkulation ein oder öffne eine UTF-8-CSV- oder TSV-Datei. Bestätige das Trennzeichen und deaktiviere die Kopfzeilenoption, wenn die erste Zeile Daten enthält. Das Profil umfasst alle akzeptierten Datenzeilen bis zu 256 KiB, 100 Spalten und 50.000 Zellen einschließlich Kopfzeilen. Leerzeilen werden übersprungen. Eine Zeile mit Trennzeichen, aber ohne Werte zählt dennoch.

## Unterschiedliche und einmal vorkommende Werte

Eine Spalte enthält `A7`, `B8`, `A7` und eine leere Zelle. Leer sind **1 von 4 (25 %)**. Es gibt **2 unterschiedliche Werte**, da A7 in dieser Anzahl einmal zählt. Nur **1 Wert kommt einmal vor**, B8. Klappe die Spalte auf, um die fünf häufigsten nicht leeren Werte zu sehen; bei Gleichstand gilt die Reihenfolge des ersten Auftretens.

Werte werden als exakter Text verglichen. `01` und `1` unterscheiden sich ebenso wie Groß- und Kleinbuchstaben. Leerzeichen bleiben erhalten; eine Zelle nur mit Leerzeichen ist daher nicht leer. Auch `NULL` und `N/A` zählen als Text.

## Kann diese Spalte ein Schlüssel sein?

Prüfe vor dem [Zusammenführen von CSV-Dateien](/de/tools/join-csv-files/), ob die Anzahl unterschiedlicher Werte der Anzahl der Datenzeilen entspricht. Dann hat jede Zeile in dieser Spalte einen anderen nicht leeren Wert. Wiederholte IDs können in einer Bestellhistorie gültig sein. Prüfe sie im [CSV-Editor](/de/tools/csv-editor/), bevor du [Duplikate entfernst](/de/tools/csv-duplicate-remover/).

Kopiere oder lade die Übersicht herunter, um Anzahlen ohne Beispielwerte weiterzugeben. Der Bericht enthält Spaltennamen; prüfe diese vor dem Teilen auf vertrauliche Informationen.

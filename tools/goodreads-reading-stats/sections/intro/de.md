## Ihr Lesejahr im Überblick

Wählen Sie auf der [Goodreads-Exportseite](https://www.goodreads.com/review/import) **Export Library**. Sobald der Download bereitsteht, speichern Sie `goodreads_library_export.csv` und öffnen Sie die Datei hier. Verwenden Sie die Originaldatei, damit ein Tabellenprogramm die Datumsangaben nicht verändert. Ihre Rezensionen und privaten Notizen bleiben im Browser.

Vergleichen Sie die Buchzahlen verschiedener Jahre und wählen Sie dann ein Jahr aus, um alle zwölf Monate zu sehen, auch Monate ohne abgeschlossenes Buch. Kopieren Sie die Zusammenfassung für ein Lesetagebuch oder planen Sie Ihr nächstes Buch mit dem [Leseplan-Rechner](/de/tools/reading-plan-calculator/).

## Welche Bücher zählen?

Jede Zeile mit `read` in `Exclusive Shelf` zählt einmal, auch wenn `Read Count` höher ist. Der Export enthält kein eigenes Datum für jedes erneute Lesen. Ein Buch mit fehlendem oder ungültigem `Date Read` zählt zur Gesamtsumme und erscheint unter **Kein Abschlussdatum**. Das Datum, an dem Sie ein Buch zur Bibliothek hinzugefügt haben, kann Jahre früher liegen und wird nie als Ersatz verwendet.

Wenn Sie beispielsweise im Januar zwei Bücher beendet haben und ein drittes kein Datum hat, beträgt die Gesamtsumme drei. Für Januar werden zwei angezeigt. Prüfen Sie die Daten im [CSV-Editor](/de/tools/csv-editor/), wenn ein Jahr unvollständig erscheint.

## So werden Seiten, Bewertungen und Autoren gezählt

Die Seitenzahl summiert positive ganze Zahlen aus `Number of Pages`. Haben die drei Bücher 240, 310 und eine unbekannte Seitenzahl, ergibt das **550 Seiten aus zwei Büchern**. Der Durchschnitt verwendet `My Rating` von 1 bis 5. Bewertungen von 5, 4 und 0 ergeben **4,5 von 5**, weil null „nicht bewertet“ bedeutet.

Die Autorenliste zeigt bis zu fünf Namen aus `Author`, sortiert nach gelesenen Büchern. Unterschiedliche Schreibweisen zählen getrennt. Mitautoren, die nur in `Additional Authors` stehen, werden nicht berücksichtigt.

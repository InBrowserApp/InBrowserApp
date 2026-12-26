## Fortlaufende Zahlen für eine Tabelle erzeugen

Gib Start, Ende und Schrittweite ein. Mit **Neue Zeile** fügst du pro Tabellenzeile eine Zahl in eine Spalte ein. Mit **Tabulator** stehen die Zahlen in einer Zeile über mehrere Spalten. Komma trennt Einträge für eine Liste durch Komma und Leerzeichen.

Für Seriennummern gib `007` als Start, `012` als Ende und `2` als Schrittweite ein. Ergänze `INV-` als Präfix und `.txt` als Suffix. Die Liste enthält `INV-007.txt`, `INV-009.txt` und `INV-011.txt`. Jeder Name ist Text. Der Download speichert alle in einer TXT-Datei.

## Warum fehlt manchmal die letzte Zahl?

Das Ende ist eine Grenze und erscheint nur, wenn ein Schritt darauf fällt. Von 10 abwärts bis 1 mit Schrittweite 2 erhältst du `10, 8, 6, 4, 2`. Die Schrittweite bleibt in beide Richtungen positiv. Gleiche Endpunkte ergeben einen Eintrag.

## Führende Nullen beim Einfügen behalten

Führende Nullen an einem der Endpunkte bestimmen die Mindeststellenzahl. Mit `001` erhältst du drei Stellen, mit `1` beginnst du ohne Auffüllung. Formatiere die Zielzellen vor dem Einfügen als Text, damit die Tabelle die Nullen behält.

Vorhandene Zeilen nummerierst du mit [Zeilennummern hinzufügen](/de/tools/add-line-numbers/). Für Zufallswerte nutze den [Zufallszahlengenerator](/de/tools/random-number-generator/).

## Ein lineares Gleichungssystem eingeben

Wähle 2 × 2 für zwei Gleichungen mit x und y oder 3 × 3 für drei Gleichungen mit x, y und z. Bringe alle Terme mit Variablen auf die linke Seite und alle Konstanten auf die rechte. Gib die Koeffizienten in jeder Zeile in derselben Reihenfolge ein. Für `x − 2y = 5` gibst du `1`, `-2` und `5` ein. Fehlt eine Variable, trage 0 ein. Mit Brüchen wie `1/3` vermeidest du Rundungsfehler.

Eine Kasse verkauft sieben Eintrittskarten für insgesamt 18 Euro. Eine Kinderkarte kostet 2 Euro, eine Erwachsenenkarte 3 Euro. Mit x Kinderkarten und y Erwachsenenkarten ergeben sich die Gleichungen `x + y = 7` und `2x + 3y = 18`. Verkauft wurden drei Kinderkarten und vier Erwachsenenkarten. Setze die Werte zur Probe ein. Die Kartenanzahl beträgt `3 + 4 = 7` und die Einnahmen betragen `2 × 3 + 3 × 4 = 18`.

## Die Eliminationsschritte nachvollziehen

In der erweiterten Koeffizientenmatrix steht jede Zeile für eine Gleichung. Die letzte Spalte enthält die rechten Seiten. Beim Gauß-Jordan-Verfahren kannst du zwei Zeilen vertauschen, eine Zeile durch eine Zahl ungleich null teilen oder ein Vielfaches einer Zeile zu einer anderen addieren. Die Lösungsmenge bleibt dabei gleich.

Im Kartenbeispiel bedeutet `R2 ← R2 − 2 × R1`, dass du von der zweiten Zeile das Doppelte der ersten abziehst. Es bleibt `y = 4`. Ziehst du diesen Wert von 7 ab, erhältst du `x = 3`.

## Wie viele Lösungen gibt es?

- **Genau eine Lösung** liegt vor, wenn jede Variable einen festen Wert hat.
- **Keine Lösung** gibt es, wenn eine Zeile einen Widerspruch wie `0 = 3` ergibt.
- **Unendlich viele Lösungen** gibt es, wenn mindestens eine Variable frei ist und kein Widerspruch vorliegt. Bei `x + y = 7` und `2x + 2y = 14` kannst du für y eine beliebige reelle Zahl t wählen. Dann gilt `x = 7 − t`.

## Wann ist die Reihenfolge wichtig?

Gib die Anzahl unterschiedlicher Elemente **n** und die Anzahl der auszuwählenden Elemente **r** ein. Beide Anzahlen aktualisieren sich während der Eingabe. Frage dich bei der Entscheidung, ob das Vertauschen zweier ausgewählter Elemente das Ergebnis ändert.

- **Kombinationen (nCr).** Wähle 3 von 10 Personen für ein Team. Dieselben drei Personen bilden unabhängig von der Reihenfolge ein Team. Es gibt **120** mögliche Teams.
- **Variationen (nPr).** Vergib Gold, Silber und Bronze an 3 derselben 10 Personen. Vertauscht man Gold und Silber, ändert sich das Ergebnis. Es gibt **720** mögliche Podestbelegungen.

Ohne Wiederholung gibt es für den ersten Platz 10 Möglichkeiten, für den zweiten 9 und für den dritten 8. Das ergibt `10 × 9 × 8 = 720`. Jedes Team erscheint in `3! = 6` Reihenfolgen; geteilt durch 6 ergibt das 120. Allgemein gilt `nPr = n! / (n − r)!` und `nCr = nPr / r!`. Das Ausrufezeichen bezeichnet die Fakultät, wobei `0! = 1` gilt.

## Was, wenn ein Element mehrfach gewählt werden kann?

Aktiviere **Wiederholung erlauben**, um Elemente erneut zu verwenden. Ein dreistelliger Code aus den Ziffern 0 bis 9 hat `10³ = 1000` Möglichkeiten, einschließlich 000. Für geordnete Auswahlen lautet die Formel `n^r`. Für ungeordnete Auswahlen, etwa drei Kugeln aus zehn Eissorten, verwende `C(n + r − 1, r)`. Das ergibt `C(12, 3) = 220` Sortenkombinationen.

Die Auswahl von null Elementen ergibt eine Möglichkeit: die leere Auswahl. Alle Ergebnisse sind exakte ganze Zahlen. Kopiere eine Anzahl, um alle Ziffern zu behalten. Für die Wahrscheinlichkeit einer bestimmten Anzahl von Erfolgen bei unabhängigen Versuchen nutze die Binomialoption im [Wahrscheinlichkeitsverteilungsrechner](/de/tools/probability-distribution-calculator/).

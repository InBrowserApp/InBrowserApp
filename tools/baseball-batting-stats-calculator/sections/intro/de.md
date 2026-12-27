## Wie berechnet man den Schlagdurchschnitt?

Teile Hits durch offizielle At-Bats. 30 Hits bei 100 At-Bats ergeben **.300**. Nutze die Spalte AB im Boxscore. Plate Appearances umfassen auch Walks, Hit by Pitch und Sacrifices, die nicht als At-Bats zählen.

Trage **alle Hits** in H ein. Ein Homerun zählt einmal in H und einmal in HR. Hits abzüglich Doubles, Triples und Homeruns ergeben die Singles. Kennst du nur AB und H, nutze den Schlagdurchschnitt. Sonst gelten leere Felder als null.

## Die Slash Line lesen

Die Reihenfolge ist Schlagdurchschnitt, On-Base Percentage und Slugging Percentage. Im Beispiel lautet die Zeile `.300/.372/.490` bei einem OPS von **.862**.

- **AVG** = `H / AB`. Jeder Hit zählt gleich.
- **OBP** = `(H + BB + HBP) / (AB + BB + HBP + SF)`. Mit 10 Walks, 2 Hit by Pitch und 1 Sacrifice Fly erreichte der Schlagmann bei 113 gewerteten Gelegenheiten 42-mal eine Base. Absichtliche Walks gehören zu BB, Sacrifice Bunts bleiben außen vor.
- **SLG** = `TB / AB`. 19 Singles, 6 Doubles, 2 Triples und 3 Homeruns ergeben `19 + 2 × 6 + 3 × 2 + 4 × 3 = 49` Total Bases. Walks und gestohlene Bases zählen nicht.
- **OPS** = `OBP + SLG`. Erst addieren, dann auf drei Nachkommastellen runden. SLG und OPS können über 1.000 liegen.

## Mehrere Spiele zusammenfassen

Addiere zuerst die Fallzahlen. 1 Hit bei 2 At-Bats und 1 bei 4 ergeben 2 bei 6, also **.333**. Der einfache Mittelwert der Spielquoten wäre fälschlich .375.

Bei nur einem Walk beträgt die OBP 1.000. Ohne At-Bat sind AVG, SLG und OPS undefiniert. Nutze den [Zähler](../tally-counter/) für Ereignisse und die [Online-Anzeigetafel](../online-scoreboard/) für Runs.

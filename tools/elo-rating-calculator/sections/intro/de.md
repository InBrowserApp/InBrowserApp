## Wie viele Elo-Punkte kannst du gewinnen oder verlieren?

Gib die beiden Elo-Zahlen vor der Partie ein und wähle für jeden Spieler einen K-Faktor. Lies die Zeile für einen Sieg von A, ein Remis oder einen Sieg von B. Jede Ergebniszelle zeigt die neue Elo-Zahl und die Änderung in Punkten. Tausche die Spieler, um dieselbe Begegnung aus der anderen Perspektive zu betrachten.

Hat A zum Beispiel 1600 Punkte und B 1400, liegt der Erwartungswert für A bei etwa **75,97 %**. Bei einem K-Faktor von 20 für beide gewinnt A bei einem Sieg **4,81** Punkte. Bei einem Remis verliert A **5,19** Punkte, bei einer Niederlage **15,19**. Bei gleichen K-Faktoren ändert sich die Elo-Zahl von B um denselben Betrag mit umgekehrtem Vorzeichen.

## Erwartungswert und Elo-Formel

Sind A und B die beiden Elo-Zahlen, beträgt der Erwartungswert für A `E = 1 / (1 + 10^((B − A) / 400))`. Für B gilt `1 − E`. Bei gleicher Elo-Zahl liegt der Erwartungswert für beide bei einem halben Punkt. Sind Remis möglich, fließt die halbe Remiswahrscheinlichkeit in den Erwartungswert ein. Die Gewinnwahrscheinlichkeit allein lässt sich daraus nicht ablesen.

Das Partieergebnis (score) zählt bei einem Sieg 1 Punkt, bei einem Remis 0,5 und bei einer Niederlage 0. Die Änderung der Elo-Zahl beträgt `K × (score − E)`. Addiere sie zur bisherigen Elo-Zahl. Je größer K ist, desto stärker wirkt sich dasselbe Ergebnis aus. Bei unterschiedlichen K-Faktoren kann der eine Spieler mehr oder weniger Punkte gewinnen, als der andere verliert.

## Welchen K-Faktor solltest du wählen?

Verwende den Wert, den dein Verein oder die Turnierleitung vorgibt. Im Beispiel beträgt er 20. Der Rechner verwendet die 400-Punkte-Skala, ohne die Differenz der Elo-Zahlen zu begrenzen. Er rundet die angezeigten Werte erst nach der Berechnung auf zwei Nachkommastellen. Sehr kleine Änderungen können dadurch als null erscheinen.

Für offizielle Schachwertungen können Tabellen, Obergrenzen und gemeinsame Aktualisierungen für einen Wertungszeitraum gelten. Manche Onlineplattformen verwenden Glicko oder andere Systeme. Für ein Vereinsturnier kannst du auch einen [Turnierspielplan](../tournament-bracket-scheduler/) erstellen und die [Schachuhr](../online-chess-clock/) nutzen.

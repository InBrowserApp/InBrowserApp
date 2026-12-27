## Wie lese ich einen Q-Q-Plot zur Normalverteilung?

Füge eine Spalte mit Messwerten oder Modellresiduen als Stichprobe A ein. Die senkrechte Achse zeigt die sortierten Beobachtungen, die waagerechte die zugehörigen Quantile der Standardnormalverteilung. Liegen die Punkte annähernd auf einer Geraden, ist die Form der Verteilung mit einer Normalverteilung vereinbar.

Im Beispiel gehört der mittlere Wert 6 zum theoretischen Quantil 0. Der größte Messwert 15 liegt über der Referenzgeraden. Er ist größer, als die Streuung im mittleren Bereich erwarten lässt. Prüfe den Originaleintrag und achte auf Muster bei benachbarten Punkten, bevor du einen Wert als auffällig einstufst. Ein Q-Q-Plot allein kann eine Normalverteilung nicht nachweisen.

## Wie werden die Normalquantile und die Referenzgerade berechnet?

Für den Rang i unter n sortierten Werten lautet die zugehörige Wahrscheinlichkeit `(i − a) / (n + 1 − 2a)`. Wie bei der R-Funktion `ppoints` gilt für bis zu 10 Beobachtungen a = 3/8, für größere Stichproben a = 1/2. Die inverse Verteilungsfunktion der Standardnormalverteilung liefert daraus die horizontale Koordinate. Andere Berechnungskonventionen können die Punkte an den Rändern leicht verschieben.

Die Gerade verläuft durch die Punkte, die das erste und dritte theoretische Quartil mit den jeweiligen Stichprobenquartilen verbinden. In der Stichprobe sind das 4 und 8. Die Berechnung interpoliert linear zwischen benachbarten Rangpositionen. Mehrfach vorkommende Werte bleiben erhalten und können waagerechte Stufen bilden. Sind beide Quartile gleich, entfällt die Gerade.

## Wie vergleiche ich zwei unterschiedlich große Stichproben?

Verwende dieselbe Einheit für beide Stichproben. A steht auf der waagerechten Achse, B auf der senkrechten. Beide Listen werden getrennt sortiert. Bei gleicher Länge bilden die beiden kleinsten Werte das erste Paar, die beiden nächstgrößeren das zweite und so weiter. Sonst bestimmt die kürzere Liste die Anzahl der Paare. Die längere wird zwischen aufeinanderfolgenden Rangpositionen linear interpoliert, vom Minimum bei 0 % bis zum Maximum bei 100 %.

Im Beispiel liegt das zweite von sechs Paaren bei 20 %. A ergibt 3,6 und B ergibt 4. Weil B hier größer ist, liegt der Punkt über `y = x`. Eine annähernd parallele Verschiebung deutet auf einen Lageunterschied hin, eine andere Steigung auf unterschiedliche Streuung. Die CSV-Datei enthält alle Paare, auch wenn Punkte übereinanderliegen.

## Eine Gerade an Wertepaare anpassen

Füge zwei Tabellenspalten in **X- und Y-Daten** ein. X steht an erster Stelle, Y an zweiter. Verwende ein Wertepaar pro Zeile. Trenne die beiden Werte mit einem Tabulator, Leerzeichen oder Semikolon. Lass die Spaltenüberschriften weg. X ist die erklärende Variable und Y die Zielvariable.

Das Beispiel verwendet die Wertepaare `(1, 3)`, `(2, 5)`, `(3, 7)` und `(4, 8)`. Die Regressionsgerade nach der Methode der kleinsten Quadrate lautet `ŷ = 1,7x + 1,5`. Die Steigung von `1,7` bedeutet, dass der angepasste Y-Wert je Einheit von X um 1,7 Einheiten steigt. Der y-Achsenabschnitt von `1,5` ist der angepasste Wert bei `X = 0`.

## Regressionsergebnis und Streudiagramm lesen

Die gewöhnliche Methode der kleinsten Quadrate wählt die Gerade, bei der die Summe der quadrierten vertikalen Residuen am kleinsten ist. Ein Residuum ist der beobachtete Y-Wert abzüglich seines angepassten Werts. Das Streudiagramm zeigt die Beobachtungen und die angepasste Gerade im beobachteten X-Bereich. Im Vergleich siehst du, wie eng die Punkte der Geraden folgen.

R² gibt an, welcher Anteil der beobachteten Streuung von Y durch die angepasste Gerade mit Achsenabschnitt erklärt wird. Im Beispiel beträgt R² etwa `0,98`. Sind alle Y-Werte gleich, ist die angepasste Gerade waagerecht und R² nicht definiert. Sind alle X-Werte gleich, gibt es keine eindeutige Regressionsgerade dieser Form.

## Einen Y-Wert prognostizieren

Gib einen **X-Wert** ein, um die angepasste Gerade an dieser Stelle auszuwerten. Für `X = 4` ergibt sich im Beispiel ein prognostizierter Y-Wert von `8,3`. Der beobachtete Wert beträgt `8`, das Residuum also `−0,3`. Eine Prognose außerhalb des beobachteten X-Bereichs ist eine Extrapolation und kann weniger zuverlässig sein.

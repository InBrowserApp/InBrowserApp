## Eine Wahrscheinlichkeitsverteilung auswählen

Die **Normalverteilung** eignet sich für eine stetige Variable, die sich durch eine Glockenkurve beschreiben lässt. Der Mittelwert `μ` bestimmt die Mitte der Kurve, die Standardabweichung `σ` ihre Streuung. Für die Standardnormalverteilung gilt `μ = 0` und `σ = 1`.

Die **Binomialverteilung** zählt Erfolge in `n` unabhängigen Versuchen mit derselben Erfolgswahrscheinlichkeit `p`. Die **Poissonverteilung** zählt Ereignisse in einem festgelegten Zeit- oder Raumintervall, wenn sie unabhängig voneinander mit konstanter mittlerer Rate auftreten. Der Parameter `λ` ist die erwartete Anzahl der Ereignisse in diesem Intervall.

## Ereignis und Grenzen eingeben

Wähle **Höchstens** für `P(X ≤ x)`, **Mindestens** für `P(X ≥ x)` oder **Zwischen** für `P(a ≤ X ≤ b)`. Gib bei der Binomial- oder Poissonverteilung ganze Zahlen als Grenzen ein. Beide Grenzen zählen mit, sodass zwischen 2 und 4 die Werte 2, 3 und 4 umfasst. **Genau** gibt die Wahrscheinlichkeit für eine bestimmte Anzahl an.

Bei der Normalverteilung sind Dezimalzahlen als Grenzen möglich. Da sie stetig ist, hat ein einzelner Punkt die Wahrscheinlichkeit null. Das Einschließen eines Grenzwerts ändert die Wahrscheinlichkeit daher nicht. Das Ergebnis erscheint als Wahrscheinlichkeit von 0 bis 1 und als Prozentwert.

## Rechenbeispiele

- **Normalverteilung.** Mit `μ = 0` und `σ = 1` beträgt die Wahrscheinlichkeit zwischen `−1` und `1` ungefähr `0,68268949`, also `68,268949 %`.
- **Binomialverteilung.** Mit `n = 10` und `p = 0,5` beträgt die Wahrscheinlichkeit für genau `5` Erfolge `0,24609375`, also `24,609375 %`.
- **Poissonverteilung.** Mit `λ = 3` beträgt die Wahrscheinlichkeit für höchstens `2` Ereignisse ungefähr `0,42319008`, also `42,319008 %`.

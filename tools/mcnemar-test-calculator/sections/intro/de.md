## Wann der McNemar-Test geeignet ist

Verwenden Sie diesen Test, wenn für jede Person oder jedes Objekt zwei Ja/Nein-Ergebnisse vorliegen, etwa Antworten auf dieselbe Frage vor und nach einem Workshop. Die Paare müssen voneinander unabhängig sein. Berücksichtigen Sie nur vollständige Paare. Getrennte Summen für beide Zeitpunkte zeigen nicht, wie viele Personen ihre Antwort geändert haben.

Sie können auch zwei Klassifikatoren auf demselben Testsatz vergleichen. Verwenden Sie das erste Modell für die Zeilen und das zweite für die Spalten. Zählen Sie eine richtige Vorhersage als Ja und einen Fehler als Nein. Eine separate [Konfusionsmatrix](../confusion-matrix-calculator/) für jedes Modell zeigt nicht, ob beide dieselben Fälle verfehlt haben.

## Eine gepaarte Tabelle eingeben

Fügen Sie diese zwei Zeilen in ein beliebiges Feld ein oder laden Sie das Beispiel. Die erste Zeile enthält Personen, die vorher Ja antworteten. Die erste Spalte enthält Personen, die nachher Ja antworteten.

```text
18  2
12  18
```

Von 50 Personen antworteten 18 beide Male mit Ja und 18 beide Male mit Nein. Zwei wechselten von Ja zu Nein, zwölf von Nein zu Ja. Der Ja-Anteil stieg von 40% auf 60%, also um 20 Prozentpunkte.

## Berechnung des exakten p-Werts

Sei `b` die Anzahl der Wechsel von Ja zu Nein und `c` die Anzahl der Wechsel von Nein zu Ja. Unter der Nullhypothese gleicher Randanteile sind beide Richtungen unter den Paaren mit Wechsel gleich wahrscheinlich. Für `X ~ Binomial(b + c, 0.5)` ist der zweiseitige p-Wert `min(1, 2 × P(X ≤ min(b, c)))`.

Hier wechselten 14 Paare; die kleinere Anzahl ist 2. Das ergibt `p ≈ 0.01294`. Dies spricht gegen gleiche Anteile. Es belegt nicht, dass der Workshop die Änderung verursacht hat. Wenn niemand wechselt, zeigt der Rechner die Prozentsätze und lässt den p-Wert leer.

Der exakte Test funktioniert auch bei wenigen diskordanten Paaren. Software mit einer Chi-Quadrat-Näherung, mit oder ohne Stetigkeitskorrektur, kann ein anderes Ergebnis liefern. Für zwei unabhängige Gruppen mit binären Ergebnissen verwenden Sie den [exakten Fisher-Test](../fishers-exact-test-calculator/). Für gepaarte numerische Messungen kommt der [gepaarte t-Test](../paired-t-test-calculator/) infrage.

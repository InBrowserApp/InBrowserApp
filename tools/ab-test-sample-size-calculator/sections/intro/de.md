## Wie viele Besucher braucht ein A/B-Test?

Verwenden Sie für A eine aktuelle Konversionsrate. Geben Sie für B die Rate ein, die der kleinsten für Sie relevanten Änderung entspricht. Wenn sich 10 % der Besucher anmelden und ein relativer Anstieg um 20 % eine Einführung rechtfertigt, geben Sie 10 und 12 ein. Der minimal nachweisbare Effekt (MDE) beträgt **2 Prozentpunkte**. Ein niedrigerer Zielwert ist ebenfalls möglich.

Bei 5 % Signifikanz und 80 % Teststärke benötigt dieses Beispiel etwa **3.841 Besucher pro Variante**, insgesamt also 7.682. Bei täglich 1.000 geeigneten neuen Besuchern für beide Varianten planen Sie mindestens 8 Tage ein, um die benötigte Stichprobengröße zu erreichen. Zählen Sie jeden Besucher nur einmal. Lassen Sie den täglichen Traffic leer, wenn Sie nur die Stichprobengröße benötigen.

## Was Teststärke und Signifikanz bedeuten

Bei 80 % Teststärke würden etwa 80 von 100 vergleichbaren Tests einen Unterschied erkennen, wenn die tatsächlichen Raten den beiden Eingaben entsprechen. Ein Signifikanzniveau von 5 % bedeutet bei gleichen Raten etwa 5 falsch positive Ergebnisse pro 100 Tests. Eine höhere Teststärke, ein niedrigeres Signifikanzniveau oder eine kleinere zu erkennende Änderung erfordert mehr Traffic.

Die Schätzung setzt ein binäres Ergebnis pro unabhängigem Besucher, zufällige Zuweisung zu gleich großen Gruppen und eine feste Stichprobengröße voraus. Geben Sie Besuchern nach der Aufnahme Zeit für eine Konversion und berücksichtigen Sie wöchentliche Traffic-Muster. Wiederholtes Prüfen und Abbrechen beim ersten kleinen p-Wert erhöht die Rate falsch positiver Ergebnisse. Nutzen Sie nach Erhebung der geplanten Beobachtungen den [Signifikanzrechner für A/B-Tests](../ab-test-significance-calculator/).

## Stichprobenformel für zwei Anteilswerte

Seien `a` und `b` die beiden Raten als Anteilswerte und `m = (a + b) / 2`. Runden Sie den folgenden Ausdruck für jede Variante auf eine ganze Besucherzahl auf.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Die Quantile der Standardnormalverteilung werden bei `1 − α/2` für z₁ und bei der gewünschten Teststärke für z₂ bestimmt. Diese zweiseitige Normalapproximation verwendet keine Stetigkeitskorrektur. Werden in einer Gruppe weniger als 10 Konversionen oder Nicht-Konversionen erwartet, wird keine Schätzung angezeigt. Für die Genauigkeit eines einzelnen Umfrageanteils verwenden Sie den [Stichprobenrechner für Umfragen](../survey-sample-size-calculator/).

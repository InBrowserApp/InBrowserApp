## Wie lese ich ein Bland–Altman-Diagramm?

Miss dieselbe Größe mit zwei Methoden in derselben Einheit. Füge pro Zeile ein Messwertpaar ein, zuerst den Wert von Methode A. Die Paare müssen voneinander unabhängig sein. Die waagerechte Achse zeigt den Mittelwert jedes Paares, die senkrechte die Differenz mit Vorzeichen. Ein positiver Wert für `A − B` bedeutet, dass A den höheren Messwert liefert.

Das erste Beispielpaar besteht aus 21 und 20. Der Punkt liegt beim Mittelwert 20,5 und der Differenz 1. Wechselst du zu `B − A`, wird die Differenz zu −1 und der Mittelwert bleibt gleich. Die CSV-Datei enthält die ursprünglichen Zeilennummern, damit du die Messwerte zu jedem Punkt wiederfindest.

## Wie werden die 95-%-Übereinstimmungsgrenzen berechnet?

Der Bias ist der Mittelwert der Differenzen. Berechne ihre Stichprobenstandardabweichung mit `n − 1` im Nenner der Varianz. Für die untere Grenze ziehst du das 1,96-Fache dieser Standardabweichung vom Bias ab, für die obere addierst du es.

Bei den zehn Beispielpaaren beträgt der Bias 1 und die Standardabweichung 2. Die Grenzen liegen bei −2,92 und 4,92. Die Differenz des letzten Paares liegt mit 6 über der oberen Grenze. Prüfe die ursprünglichen Messwerte und die Messbedingungen, bevor du ein Paar ausschließt.

## Sind die beiden Messmethoden austauschbar?

Auch bei hoher Korrelation können die Messwerte um einen festen Betrag voneinander abweichen. Lege vor der Auswertung fest, welche Abweichungen für deinen Zweck vertretbar sind. Vergleiche beide Grenzen mit diesem Toleranzbereich. Ein kleiner Bias kann große Unterschiede bei einzelnen Messungen verdecken.

Sind die Differenzen annähernd normalverteilt und bleiben ihr Mittelwert und ihre Streuung über den Messbereich stabil, liegen voraussichtlich etwa 95 % der Einzeldifferenzen zwischen den Grenzen. Ein Konfidenzintervall für den Bias beschreibt dagegen die Unsicherheit des geschätzten Mittelwerts. Kleine Stichproben können ungenaue Schätzungen liefern. Prüfe einen erkennbaren Trend oder eine fächerförmige Punktwolke genauer. Bei wiederholten Messungen am selben Objekt muss die Analyse deren Abhängigkeit berücksichtigen.

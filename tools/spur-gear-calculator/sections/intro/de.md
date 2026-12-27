## So bestimmst du den Modul eines Stirnrads

Zähle die Zähne von Zahnrad 1 und wähle **Kopfkreisdurchmesser** in mm oder Zoll. Miss mit einem Messschieber über gegenüberliegende Zahnspitzen. Bei ungerader Zähnezahl liegt keine Spitze direkt gegenüber, sodass der Messwert zu klein ausfallen kann. Abgenutzte Spitzen verringern den Messwert ebenfalls. Vergleiche die Schätzung mit Kataloggrößen und prüfe vor der Ersatzbestellung den Eingriffswinkel.

Für ein Standardzahnrad mit z Zähnen und Kopfkreisdurchmesser D in Millimetern gilt `m = D / (z + 2)`. Ein Zahnrad mit 20 Zähnen und 44 mm Kopfkreisdurchmesser hat den Modul **2 mm**. Wenn Modul oder Diametral Pitch bekannt sind, gib sie direkt ein. Diametral Pitch zählt Zähne pro Zoll Teilkreisdurchmesser, daher gilt `DP = 25.4 / m`.

## Teilkreisdurchmesser und Achsabstand

Die Teilkreise zweier Standardzahnräder berühren sich beim nominalen Achsabstand. Der Teilkreisdurchmesser ist `d = m × z`. Bei Modul 2 und 20 beziehungsweise 40 Zähnen betragen die Teilkreisdurchmesser 40 und 80 mm. Die Achsen liegen **60 mm** auseinander, also die Hälfte der Summe der Teilkreisdurchmesser. Lass Zahnrad 2 leer, um ein einzelnes Zahnrad zu berechnen. Mit dem [Übersetzungsrechner](../gear-ratio-calculator/) prüfst du Drehzahl und Drehrichtung am Ausgang.

Die Teilung ist der Abstand entlang des Teilkreises zwischen entsprechenden Punkten benachbarter Zähne, `π × m`. Die Evolvente beginnt am Grundkreis mit dem Durchmesser `d × cos(20°)`. Bei voller Zahnhöhe und einer Fußhöhe von 1,25 Modulen beträgt der Fußkreisdurchmesser `d − 2.5 × m`.

## Passen die Zahnräder zusammen?

Beide Zahnräder benötigen denselben Modul und Eingriffswinkel. Diese Nennmaße gelten für außenverzahnte Stirnräder ohne Profilverschiebung. Bei kleinen Zahnrädern kann das Werkzeug Unterschnitt erzeugen und den Zahnfuß schwächen. Prüfe Interferenz, Zahnflankenspiel und Festigkeit separat. Schrägverzahnte und profilverschobene Zahnräder benötigen andere Berechnungen.

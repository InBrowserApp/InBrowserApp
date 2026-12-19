## Zwei Conversion-Raten vergleichen

Verwende eine Datenzeile pro Gruppe. Gib bei einem Anmeldungstest die Zahl der eindeutig zugewiesenen Besucher je Version und die Zahl ihrer Anmeldungen ein. Verwende für beide Gruppen denselben Beobachtungszeitraum und dieselbe Conversion-Definition. Wer sich zweimal anmeldet, zählt nur einmal.

Im Beispiel konvertieren bei A 100 von 1000 Besuchern und bei B 120 von 1000. Die Raten betragen 10 % und 12 %.

- **Absolute Differenz** bedeutet B minus A: eine Steigerung um 2 Prozentpunkte.
- **Relative Veränderung** teilt die Differenz durch A: eine Steigerung um 20 %. Ist A null, ist dieses Verhältnis nicht definiert; die Punktdifferenz bleibt gültig.

## Ist der Unterschied statistisch signifikant?

Der zweiseitige z-Test prüft, ob sich die Raten in irgendeine Richtung unterscheiden. Unter der Hypothese gleicher Conversion-Wahrscheinlichkeiten werden die konvertierten Besucher beider Gruppen addiert und durch alle Besucher geteilt; das ergibt r. Für Gruppengrößen nA und nB lautet der Standardfehler `√(r × (1 − r) × (1/nA + 1/nB))`. Teile die Differenz der Anteile durch diesen Fehler für z.

Der p-Wert ist unter dieser Hypothese die Wahrscheinlichkeit einer mindestens so extremen Teststatistik in einer der beiden Richtungen. Im Beispiel beträgt er etwa 0,153 und liegt über 0,05. Die Daten belegen keinen Unterschied; sie beweisen aber auch nicht, dass die Versionen gleich gut sind. Eine statistisch signifikante Änderung kann für eine Einführung zu klein sein.

## Wann eignet sich der Test?

Verwende unabhängige, zufällig zugewiesene Gruppen und einen vorab geplanten Vergleich. Wiederholtes Prüfen und Abbrechen, sobald p unter 0,05 fällt, erhöht die Zahl falsch positiver Ergebnisse. Mehrere Varianten oder Kennzahlen erfordern ebenfalls Anpassungen.

Der Rechner verzichtet auf den z-Test, wenn in einer Gruppe weniger als 10 Conversions oder 10 Nicht-Conversions beobachtet oder unter gleichen Conversion-Raten erwartet werden. Multipliziere die Größe jeder Gruppe mit der gepoolten Rate r und mit 1 − r, um die erwarteten Anzahlen zu erhalten. Bei kleinen Häufigkeiten kommt Fishers exakter Test infrage. Mehr zu Randwahrscheinlichkeiten bietet der [Wahrscheinlichkeitsverteilungsrechner](/de/tools/probability-distribution-calculator/).

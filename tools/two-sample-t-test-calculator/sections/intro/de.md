## Wann wird ein Zweistichproben-t-Test verwendet?

Der Welch-t-Test vergleicht Mittelwerte zweier unabhängiger Gruppen, auch bei unterschiedlichen Größen oder Varianzen. Vergleiche beispielsweise Prüfungsergebnisse zweier Studierendengruppen. Legten dieselben Personen beide Tests ab, verwende stattdessen einen gepaarten Test. Auch innerhalb jeder Gruppe müssen Beobachtungen unabhängig sein. Bei kleinen Stichproben achte auf annähernd normale Verteilungen ohne starke Ausreißer.

Gib für jede Gruppe Größe, Mittelwert und **Stichprobenstandardabweichung** ein (mit `n − 1`). Bei Einzelwerten berechne diese Kennzahlen getrennt mit dem [Standardabweichungsrechner](../standard-deviation-percentile-calculator/). Beide Standardabweichungen müssen hier positiv sein.

## p-Wert und Konfidenzintervall lesen

Angenommen, 30 Studierende in A erzielten im Mittel 85 Punkte bei Standardabweichung 10. In B erzielten 25 im Mittel 79 bei Standardabweichung 12. Die beobachtete Differenz beträgt **6 Punkte**. Das 95%-Konfidenzintervall für die Differenz der Mittelwerte der Grundgesamtheiten reicht von etwa −0,07 bis 12,07 Punkten.

Der Standardfehler ist `SE = √(10²/30 + 12²/25)`. Sechs geteilt durch diesen Fehler ergibt `t ≈ 1,99`. Welchs Formel ergibt etwa 46,83 Freiheitsgrade. Bei gleichen Mittelwerten der Grundgesamtheiten und unter den Testannahmen beträgt die Wahrscheinlichkeit einer mindestens so extremen t-Statistik in einer der beiden Richtungen etwa **5,25 %**.

Bei 5 % Signifikanzniveau reicht dieses Ergebnis nicht aus, um gleiche Mittelwerte zu verwerfen. Das Intervall enthält null und lässt auch einen erheblichen Vorteil für A zu. Der Test belegt keine Gleichwertigkeit. Für einen einzelnen Mittelwert der Grundgesamtheit nutze den [Konfidenzintervall-Rechner](../confidence-interval-calculator/).

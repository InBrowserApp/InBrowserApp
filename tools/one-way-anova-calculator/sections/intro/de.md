## Mehrere Gruppenmittelwerte vergleichen

Mit einer einfaktoriellen Varianzanalyse (ANOVA) vergleichen Sie ein numerisches Merkmal zwischen unabhängigen Gruppen, die durch einen Faktor definiert sind. Vergleichen Sie zum Beispiel Prüfungsergebnisse von drei Klassen mit unterschiedlichen Unterrichtsmethoden. Fügen Sie eine Gruppe pro Spalte ohne Kopfzeile ein. Jede Gruppe benötigt mindestens zwei Werte. Die Gruppengrößen dürfen sich unterscheiden. Leere Tabellenzellen werden in ihrer jeweiligen Spalte übersprungen.

## Die ANOVA-Tabelle lesen

Im Beispiel sind die Gruppen `1, 2, 3`, `3, 4, 5` und `5, 6, 7`. Ihre Mittelwerte sind 2, 4 und 6. Die Nullhypothese besagt, dass alle Populationsmittelwerte gleich sind.

Die Quadratsumme (SS) zwischen den Gruppen beträgt 24, die innerhalb der Gruppen 6. Teilen Sie jede durch ihre Freiheitsgrade (df), um das mittlere Quadrat (MS) zu erhalten. Bei drei Gruppen und neun Beobachtungen sind die Freiheitsgrade 2 und 6. Der Quotient der mittleren Quadrate ergibt **F(2, 6) = 12** und einen rechtsseitigen **p-Wert von 0,008**.

Eta-Quadrat (η²) ist die SS zwischen den Gruppen geteilt durch die Gesamt-SS. Hier gilt 24 / 30 = 0,8: Die Gruppenzugehörigkeit erklärt also 80 % der beobachteten Variation. Das allein belegt keine Kausalität.

## Wann ist dieser Test geeignet?

Der klassische F-Test setzt unabhängige Beobachtungen, annähernd normalverteilte Residuen und gleiche Populationsvarianzen voraus. Vergleichen Sie die Stichprobenstandardabweichungen und prüfen Sie auf Ausreißer, besonders bei unterschiedlichen Gruppengrößen. Verwenden Sie für zwei unabhängige Gruppen mit ungleichen Varianzen den [Welch-t-Test für zwei Stichproben](../two-sample-t-test-calculator/). Für Vorher-nachher-Messungen an denselben Personen verwenden Sie den [gepaarten t-Test](../paired-t-test-calculator/).

Ein kleiner p-Wert spricht dafür, dass sich mindestens ein Mittelwert unterscheidet. Er zeigt nicht, welche Gruppen sich unterscheiden. Untersuchen Sie einzelne Paare mit einem multiplen Vergleichsverfahren wie dem Tukey-Test.

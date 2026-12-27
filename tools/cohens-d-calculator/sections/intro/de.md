## Wie weit liegen die Gruppen auseinander?

Cohens d drückt den Unterschied zwischen zwei Mittelwerten in Standardabweichungen aus. Vergleichen Sie damit unabhängige Gruppen auf derselben Skala, etwa zwei Klassen bei derselben Prüfung. Geben Sie für jede Gruppe Stichprobengröße, Mittelwert und Stichprobenstandardabweichung ein. Wird stattdessen der Standardfehler des Mittelwerts angegeben, multiplizieren Sie ihn bei einer einfachen Zufallsstichprobe mit der Wurzel der Stichprobengröße, um die Stichprobenstandardabweichung zu erhalten.

Angenommen, 20 Schüler in Gruppe A erreichen im Mittel 85 Punkte und 20 in Gruppe B 80 Punkte. Beide Stichprobenstandardabweichungen betragen 10 Punkte. Die Differenz von fünf Punkten ergibt `d = (85 − 80) / 10 = 0.5` und Hedges’ g beträgt etwa 0,4901. Tauschen Sie die Gruppen, um beide Vorzeichen umzukehren, ohne den Betrag zu ändern. Ein positiver Effekt muss nicht erwünscht sein, wenn niedrigere Werte besser sind.

## Berechnung von Cohens d und Hedges’ g

Die gepoolte Standardabweichung ist die Wurzel aus dem gewichteten Mittel der Stichprobenvarianzen. Das Gewicht jeder Gruppe ist ihre Stichprobengröße minus eins. Der Rechner teilt den Mittelwert von A minus dem von B durch diese Standardabweichung. Wenn beide Gruppen keine Streuung aufweisen, fehlt eine Skala für die Division.

Cohens d überschätzt bei kleinen Stichproben tendenziell den Betrag des Effekts in der Grundgesamtheit. Hedges’ g multipliziert d mit dem Korrekturfaktor `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, wobei Γ die Gammafunktion und `ν = nA + nB − 2` ist. Mit wachsender Stichprobengröße nähern sich die Schätzwerte an.

## Den passenden Vergleich wählen

Eine gepoolte Skala ist am einfachsten zu interpretieren, wenn die Grundgesamtheiten ähnlich stark streuen. Beurteilen Sie den Effekt anhand von Unterschieden, die in Ihrem Fachgebiet relevant sind. Eine Effektgröße allein belegt keine statistische Signifikanz. Nutzen Sie den [Welch-t-Test](../two-sample-t-test-calculator/) für ein Konfidenzintervall und einen Test der Mittelwertdifferenz.

Berechnen Sie bei Rohdaten zunächst die [Stichprobenstandardabweichung](../standard-deviation-percentile-calculator/) jeder Gruppe. Für Vorher-nachher-Werte derselben Personen verwenden Sie einen [gepaarten t-Test](../paired-t-test-calculator/), um die Veränderungen zu beurteilen.

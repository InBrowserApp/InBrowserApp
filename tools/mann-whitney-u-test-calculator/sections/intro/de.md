## Wann der Mann–Whitney-U-Test verwendet wird

Der Mann–Whitney-U-Test, auch Wilcoxon-Rangsummentest genannt, vergleicht zwei unabhängige Stichproben anhand der Rangfolge ihrer Beobachtungen. Vergleichen Sie zum Beispiel Zufriedenheitsbewertungen zweier Kundengruppen. Geben Sie jede Antwort einmal ein, auch bei gleichen Bewertungen. Verwenden Sie für beide Gruppen dieselbe Skala.

Die Nullhypothese besagt, dass beide Gruppen aus derselben Verteilung stammen. Der Test reagiert auf die Tendenz einer Gruppe zu höheren Werten. Eine Interpretation als Verschiebung der Mediane setzt ähnliche Verteilungsformen und Streuungen voraus. Ein großer p-Wert belegt keine Gleichwertigkeit der Gruppen.

## U und Effektstärke ablesen

Probieren Sie A = `5 7 8 9 10` und B = `1 2 3 4 6`. Von den 25 Paaren mit je einer Beobachtung aus jeder Gruppe ist A in 24 Fällen höher. Der Rechner ergibt **U(A) = 24**, **U(B) = 1**, einen zweiseitigen p-Wert von etwa **0.01587** und eine rangbiseriale Korrelation von **0.92**.

Jede Bindung zählt für jede Gruppe einen halben Punkt. Manche Tabellen geben nur das kleinere U an. Hier zeigt das Vorzeichen von `2 × U(A) / (nA × nB) − 1` die Richtung des Effekts. Positive Werte stehen für höhere Werte in A. Legen Sie eine einseitige Hypothese vor der Auswertung fest.

## Wie p-Werte berechnet werden

Bei insgesamt bis zu 40 Beobachtungen führt der Rechner die Werte zusammen, vergibt bei Bindungen mittlere Ränge und zählt alle möglichen Gruppenzuordnungen mit den ursprünglichen Gruppengrößen. Der zweiseitige p-Wert ist das Doppelte der kleineren einschließlichen Randwahrscheinlichkeit, begrenzt auf 1. Andere Programme können Bindungen anders behandeln.

Bei größeren Stichproben verwendet er eine Normalapproximation mit Bindungskorrektur und einer Stetigkeitskorrektur von 0,5. Vorsicht ist geboten, wenn eine Gruppe klein ist oder viele Beobachtungen denselben Rang haben. Sind alle Beobachtungen gleich, variieren die Ränge nicht.

Für den Vergleich unabhängiger Mittelwerte siehe den [t-Test für zwei Stichproben](../two-sample-t-test-calculator/). Bei wiederholten Messungen an denselben Personen kommt der [gepaarte t-Test](../paired-t-test-calculator/) infrage, wenn die Differenzen annähernd normalverteilt sind, oder der Wilcoxon-Vorzeichen-Rang-Test bei symmetrischen Differenzen.

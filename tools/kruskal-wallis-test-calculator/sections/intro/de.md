## Wann ist der Kruskal–Wallis-Test geeignet?

Dieser Rangtest vergleicht unabhängige Gruppen hinsichtlich eines geordneten Merkmals, etwa Kundenzufriedenheit in drei Geschäften oder Wartezeiten in mehreren Kliniken. Er eignet sich für ordinale Bewertungen und schiefe Messwerte. Jede Beobachtung muss unabhängig sein. Bei wiederholten Messungen derselben Personen unter mindestens drei Bedingungen kommt stattdessen der Friedman-Test infrage.

Fügen Sie pro Spalte eine Gruppe aus einer Tabelle ein. Entfernen Sie Überschriften und verwenden Sie das Dezimaltrennzeichen Ihrer Sprache. Gruppen dürfen unterschiedlich groß sein. Lassen Sie fehlende Zellen mithilfe von Tabulatoren leer, damit spätere Werte in der richtigen Spalte bleiben. Leerzeichen trennen Werte, können aber keine fehlenden Zellen markieren. Der Rechner benötigt mindestens zwei Beobachtungen pro Spalte und läuft im Browser.

## Beispiel mit gleichen Werten

Laden Sie das Beispiel mit drei Gruppen zu je fünf Bewertungen. Die erste Gruppe enthält 1, 2, 2, 3 und 4. Unter allen 15 Werten belegen die beiden Zweien die Ränge 2 und 3 und erhalten daher jeweils Rang 2,5. Die mittleren Ränge der drei Gruppen betragen 3,4, 8,1 und 12,5.

Die bindungskorrigierte Statistik beträgt H ≈ 10,5051 bei 2 Freiheitsgraden. Der approximative p-Wert beträgt 0,00523. Auf dem Signifikanzniveau von 5 % spricht dies gegen die Nullhypothese gleicher Verteilungen aller Gruppen. Ein höherer mittlerer Rang weist auf tendenziell höhere Werte hin.

## H und p-Wert interpretieren

H misst, wie weit der mittlere Rang jeder Gruppe vom gesamten mittleren Rang entfernt ist, gewichtet nach Gruppengröße. Der Rechner korrigiert Bindungen und verwendet die obere Fläche einer Chi-Quadrat-Verteilung mit einem Freiheitsgrad weniger als Gruppen. Sind alle Werte gleich, gibt es keine Rangvariation für den Test.

- Bei weniger als fünf Beobachtungen in einer Gruppe oder vielen Bindungen kann die Approximation unzuverlässig sein. Bei kleinen Stichproben kommt ein Permutationstest infrage.
- Ein kleiner p-Wert zeigt nicht, welche Paare sich unterscheiden. Für Anschlussvergleiche eignet sich etwa der Dunn-Test mit einer Korrektur für multiples Testen wie der Holm-Methode.
- Rangunterschiede können Unterschiede in Streuung oder Form widerspiegeln. Interpretieren Sie sie nur bei ähnlicher Form und Streuung als Verschiebung der Mediane. Ein großer p-Wert beweist keine Gleichheit.

Für zwei unabhängige Gruppen bietet der [Mann–Whitney-U-Test](../mann-whitney-u-test-calculator/) einen Vergleich. Zum Vergleich von Mittelwerten unter den üblichen Annahmen der Normalverteilung und Varianzgleichheit verwenden Sie die [einfaktorielle ANOVA](../one-way-anova-calculator/).

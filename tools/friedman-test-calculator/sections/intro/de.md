## Wann ist der Friedman-Test geeignet?

Verwenden Sie den Friedman-Test, wenn dieselben Personen drei oder mehr Entwürfe bewerten oder dieselben Objekte unter mehreren Bedingungen gemessen werden. Das Ergebnis kann eine geordnete Bewertung oder ein numerischer Messwert sein. Die Zeilen müssen voneinander unabhängig sein. Unter der Nullhypothese sind die Bezeichnungen der Bedingungen innerhalb jeder Zeile austauschbar.

Fügen Sie einen rechteckigen Bereich aus einer Tabelle ein. Behalten Sie für jede Person dieselbe Reihenfolge der Bedingungen bei. Entfernen Sie Überschriften und ID-Spalten, verwenden Sie Ihr lokales Dezimaltrennzeichen und prüfen Sie fehlende Messwerte anhand der Quelle. Null zählt als Messwert. Der Rechner läuft lokal und benötigt vollständige Zeilen.

## Beispiel mit gleichen Bewertungen

Laden Sie das Beispiel, um drei von 12 Personen bewertete Entwürfe zu vergleichen. Die erste Person vergab 2, 4 und 4 Punkte. Der niedrigste Wert erhält Rang 1. Die gleichen Werte teilen sich die Ränge 2 und 3 und erhalten jeweils 2,5. Nach separater Rangbildung je Zeile betragen die mittleren Ränge 1,125, 2,083 und 2,792.

Die bindungskorrigierte Statistik beträgt Q ≈ 17,522 bei 2 Freiheitsgraden. Der approximative p-Wert ist 0,000157 und Kendalls W beträgt etwa 0,730. Der dritte Entwurf wird tendenziell höher bewertet. Der globale Test allein zeigt nicht, welche Paare sich unterscheiden.

## Ergebnisse interpretieren

- Q misst, wie stark die Rangsummen von gleichen Summen abweichen. Der approximative p-Wert stammt aus dem oberen Bereich einer Chi-Quadrat-Verteilung mit einem Freiheitsgrad weniger als Bedingungen.
- Kendalls W teilt Q durch das Produkt aus Zeilenzahl und Freiheitsgraden. Es reicht von 0 bei gleichen Rangsummen bis 1 bei vollständiger Übereinstimmung der Reihenfolge. Sind alle Werte innerhalb jeder Zeile gleich, gibt es keine Reihenfolge zu testen.
- Prüfen Sie bei wenigen Zeilen, wenigen Bedingungen oder vielen gleichen Werten die Approximation mit einem Permutationstest, der die Bezeichnungen innerhalb der Zeilen vertauscht. Die Warnung folgt den [Hinweisen von SciPy zum Stichprobenumfang](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Für zwei gepaarte Bedingungen kommt der [Wilcoxon-Vorzeichen-Rang-Test](../wilcoxon-signed-rank-test-calculator/) infrage. Korrigieren Sie mehrere nachfolgende Vergleiche mit einer Methode wie Holm. Für unabhängige Gruppen verwenden Sie den [Kruskal–Wallis-Test](../kruskal-wallis-test-calculator/).

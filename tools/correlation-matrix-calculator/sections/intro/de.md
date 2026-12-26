## So berechnest du eine Korrelationsmatrix

Kopiere die Zahlenspalten samt Namen in der ersten Zeile. Jede Zeile steht für eine Beobachtung, etwa Absatz und Wetter am selben Tag. Lass Datumsangaben, IDs und andere Bezeichnungen weg. Ohne Überschriften kannst du die Option für die erste Zeile ausschalten, um A, B, C usw. zu verwenden. Trenne die Spalten bei Dezimalkommas mit Tabulatoren oder Semikolons.

Lies den Wert am Schnittpunkt zweier Variablen ab. Im Beispiel beträgt die Pearson-Korrelation über sechs Tage zwischen Temperatur und Absatz von Kaltgetränken etwa **0,951**, bei Heißgetränken **−0,922**. Die Matrix ist symmetrisch. Auf der Diagonalen wird jede Spalte mit sich selbst verglichen.

## Pearson oder Spearman?

**Pearsons r** misst den linearen Zusammenhang. Die Summe der paarweisen Produkte der Abweichungen vom jeweiligen Mittelwert wird durch die Wurzel aus dem Produkt beider Abweichungsquadratsummen geteilt. Ein Ausreißer kann das Ergebnis stark beeinflussen. Prüfe das Variablenpaar im Streudiagramm im [Rechner für lineare Regression](../linear-regression-calculator/).

**Spearmans ρ** misst, wie konsequent eine Variable mit zunehmender anderer Variable steigt oder fällt. Dazu wird die Pearson-Formel auf Ränge angewandt. Gleiche Werte erhalten den mittleren Rang. Beim Vergleich mit dem Kaltgetränkeabsatz haben die beiden Tage mit 22 Grad jeweils Rang 4,5.

## Was bedeuten Farben und Stichprobengrößen?

Werte nahe +1 zeigen einen starken positiven, Werte nahe −1 einen starken negativen Zusammenhang. Bei null kann ein gekrümmter Zusammenhang vorliegen. Korrelation allein belegt keine Ursache.

Jede Zelle nutzt nur Zeilen mit beiden Werten. Die Ränge werden dafür neu berechnet. Eine fehlende Besucherzahl reduziert die Stichprobe bei den betroffenen Paaren auf fünf. Gibt es nur zwei Beobachtungen und ändern sich beide Werte, ist der Koeffizient immer +1 oder −1. Prüfe deshalb **n**. Bei einer konstanten Spalte ist die Korrelation nicht definiert.

Kopiere die Koeffizienten in eine Tabelle oder lade eine CSV-Datei herunter. Die Spaltennamen sind enthalten, undefinierte Werte bleiben leer. Um die Streuung zu vergleichen, kannst du einen [Boxplot erstellen](../box-plot-maker/).

## L-Pad für einen Hochtöner berechnen

Ist der Hochtöner unter gleichen Messbedingungen um 3 dB empfindlicher als der Tieftöner, beginne mit einer Dämpfung von 3 dB. Gib die Impedanz des Chassis und die gewünschte Dämpfung als positiven Wert ein. Der Rechner ermittelt zwei Widerstände, mit denen die Eingangsimpedanz im rein ohmschen Modell der Impedanz des Chassis entspricht.

Schließe das L-Pad hinter dem Hochpass der [Frequenzweiche](../speaker-crossover-calculator/) an. Die beiden Kreise links sind die Eingangsklemmen. Schalte R1 in Reihe mit dem Chassis und R2 direkt parallel zu dessen Anschlüssen. Im Schaltbild steht Z für das Chassis. Das L-Pad ersetzt den Hochpass nicht.

## Beispiel für ein Chassis mit 8 Ω

Für eine Dämpfung von 6 dB brauchst du etwa 3,99 Ω in Reihe und 8,04 Ω parallel. Bei 10 W Eingangsleistung setzt R1 etwa 4,99 W in Wärme um, R2 etwa 2,50 W. Am Chassis kommen rund 2,51 W an.

Um vorhandene Bauteile zu prüfen, wähle „Widerstände prüfen“ und gib die tatsächlichen Werte ein. Bei R1 mit 4 Ω und R2 mit 8 Ω liegt am selben Chassis die halbe Eingangsspannung an. Die Dämpfung beträgt etwa 6,02 dB und die Eingangsimpedanz 8 Ω.

## Formeln und Belastbarkeit

Für die Dämpfung A in Dezibel und die Impedanz Z des Chassis beträgt das Spannungsverhältnis `k = 10^(−A/20)`. Die idealen Widerstandswerte sind `R1 = Z(1 − k)` und `R2 = Zk/(1 − k)`. Bei anderen Werten bildet die Parallelschaltung aus R2 und Z den unteren Zweig eines [Spannungsteilers](../voltage-divider-calculator/). Addiere R1 zum Ersatzwiderstand dieses Zweigs, um die Eingangsimpedanz zu erhalten.

Die Impedanz eines realen Chassis hängt von der Frequenz ab. Prüfe die Last für Frequenzweiche und Verstärker, miss den Frequenzgang und berücksichtige Bauteiltoleranzen. Verwende ausreichend gekühlte Leistungswiderstände mit einer Nennleistung oberhalb der berechneten Verlustleistung. Beachte die Herstellerangaben zur Verringerung der zulässigen Belastung bei höheren Temperaturen.

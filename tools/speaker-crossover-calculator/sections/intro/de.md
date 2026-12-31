## So berechnest du eine passive Zweiwege-Frequenzweiche

Gib die Trennfrequenz in Hertz und die Impedanz jedes Chassis in Ohm ein. Wenn du Impedanzkurven hast, verwende als Näherung den Betrag der Impedanz nahe der Trennfrequenz. Die Nennimpedanz ist ein grober Richtwert. Der mit einem Multimeter gemessene Gleichstromwiderstand kann deutlich davon abweichen.

Beide Zweige liegen am selben Verstärkerausgang. Die beiden Kreise links in jedem Schaltbild sind die Eingangsklemmen. Das Rechteck rechts stellt das Chassis als Widerstand dar. Eine Spule (L) in Reihe mit dem Tieftöner dämpft hohe Frequenzen. Ein Kondensator (C) in Reihe mit dem Hochtöner dämpft tiefe Frequenzen. Bei Filtern zweiter Ordnung kommt parallel zu jedem Chassis ein weiteres Bauteil hinzu.

## Welches Filter passt zu deinem Lautsprecher?

Ein Filter erster Ordnung hat eine Flankensteilheit von 6 dB pro Oktave, beide Filter zweiter Ordnung von 12 dB pro Oktave. Diese Werte gelten weit im Sperrbereich. Bei der Trennfrequenz liegt der Pegel in jedem Zweig bei Filtern erster Ordnung und bei Butterworth-Filtern zweiter Ordnung etwa 3 dB unter dem Durchlasspegel. Bei Linkwitz–Riley-Filtern zweiter Ordnung sind es etwa 6 dB je Zweig.

Nimm als Beispiel ein Butterworth-Filter zweiter Ordnung bei 2.500 Hz für einen Tieftöner mit 8 Ω und einen Hochtöner mit 6 Ω. Für den Tieftöner brauchst du **0,7203 mH in Reihe und 5,627 µF parallel**, für den Hochtöner **7,503 µF in Reihe und 0,5402 mH parallel**.

## Formeln und Grenzen in der Praxis

Mit der Kreisfrequenz `ω = 2πf` und dem Lastwiderstand `R` des jeweiligen Zweigs gilt bei erster Ordnung `L = R/ω` für den Tieftöner und `C = 1/(ωR)` für den Hochtöner. Bei zweiter Ordnung gelten in jedem Zweig `L = R/(ωQ)` und `C = Q/(ωR)`. Setze für Butterworth `Q = 1/√2` und für Linkwitz–Riley `Q = 0.5` ein. Die Ergebnisse erhältst du in Henry und Farad.

Bei idealen Filtern zweiter Ordnung sind die beiden Ausgangssignale an der Trennfrequenz um 180° phasenverschoben. Bei Linkwitz–Riley-Weichen zweiter Ordnung mit zeitlich ausgerichteten Chassis wird häufig ein Chassis umgepolt. Die richtige Polung hängt vom Übertragungsverhalten und der Anordnung der Chassis ab. Prüfe die empfohlene Mindesttrennfrequenz und Flankensteilheit des Hochtöners, die Belastbarkeit der Bauteile und die Last am Verstärker. Miss den fertigen Lautsprecher, denn Impedanz, Empfindlichkeit und Spulenwiderstand beeinflussen das Ergebnis.

Mit dem [Blindwiderstandsrechner](../reactance-calculator/) prüfst du ein Bauteil bei einer bestimmten Frequenz. Mit dem [Lautsprecher-Schalldruckrechner](../speaker-spl-calculator/) schätzt du den Pegel am Hörplatz.

## Einen LC-Schwingkreis abstimmen

Wählen Sie die gesuchte Größe und geben Sie die beiden bekannten Werte ein. Eine Spule mit 10 µH und ein Kondensator mit 100 pF schwingen beispielsweise bei etwa **5,033 MHz**. Um diese Spule auf **5 MHz** abzustimmen, wählen Sie Kapazität und geben 5 MHz und 10 µH ein. Der ideale Wert beträgt etwa **101,32 pF**. Mit dem [Kondensator-Kombinationsrechner](../series-parallel-capacitor-calculator/) können Sie vorhandene Werte ausprobieren.

## Wie funktioniert die LC-Resonanz?

Energie pendelt zwischen dem Magnetfeld der Spule und dem elektrischen Feld des Kondensators. Bei Resonanz sind die beiden [Blindwiderstandsbeträge](../reactance-calculator/) gleich. Ein idealer LC-Reihenschwingkreis hat bei Resonanz die Impedanz null, ein idealer Parallelschwingkreis eine unendlich große Impedanz.

- Resonanzfrequenz in Hertz — `f = 1 / (2π√(LC))`
- Induktivität in Henry — `L = 1 / ((2πf)²C)`
- Kapazität in Farad — `C = 1 / ((2πf)²L)`

Die Verdoppelung eines einzelnen Bauteilwerts teilt die Frequenz durch √2. Die Verdoppelung beider halbiert sie.

## Wie stark verschieben Bauteiltoleranzen die Frequenz?

Wählen Sie die symmetrische Toleranz jedes Bauteils oder setzen Sie sie auf 0 %, um den Wert festzuhalten. Bei 10 µH ±5 % und 100 pF ±10 % liegt die niedrigste Frequenz bei etwa **4,683 MHz**, wenn beide Werte maximal sind. Die höchste beträgt etwa **5,443 MHz**, wenn beide minimal sind.

Dies sind Grenzen des idealen Modells für den ungünstigsten Fall. Bei der Berechnung eines Bauteilwerts verwendet der Bereich dessen ungerundeten Wert. Streukapazität, Spulenverluste und Belastung können das gemessene Verhalten verändern. Widerstand und Bandbreite untersuchen Sie mit dem [RLC-Bode-Diagramm](../rc-rlc-bode-plot/).

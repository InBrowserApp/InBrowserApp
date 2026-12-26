## Welche Betriebsart des NE555 passt zu meiner Schaltung?

Wähle **Astabil** für ein periodisches Signal, etwa für eine blinkende LED oder einen Tongenerator. **Monostabil** erzeugt nach jedem Trigger einen einzelnen Impuls. Gib die Widerstände und die Kapazität mit ihren Einheiten ein. Das Diagramm zeigt das ideale Signal an Pin 3. Der Tastgrad gibt an, wie viel Prozent einer Periode der Ausgang auf High liegt.

## Frequenz und Tastgrad der astabilen Kippstufe

RA liegt zwischen Plus und dem Entladeanschluss an Pin 7. RB verbindet Pin 7 mit den zusammengeschalteten Pins 2 und 6. Von dort führt der Kondensator nach Masse. Er lädt sich über beide Widerstände von einem Drittel auf zwei Drittel der Versorgungsspannung auf und entlädt sich über RB.

Mit Widerständen in Ohm und Kapazität in Farad erhältst du die Zeiten in Sekunden. Die High-Zeit beträgt `ln(2) × (RA + RB) × C`, die Low-Zeit `ln(2) × RB × C`. Ihre Summe ergibt die Periodendauer. Deren Kehrwert ist die Frequenz. Teile die High-Zeit durch die Periodendauer, um den Tastgrad zu erhalten.

Bei 10 kΩ, 47 kΩ und 10 µF ergeben sich rund 395,1 ms High-Zeit und 325,8 ms Low-Zeit, also **1,387 Hz** und **54,81 %** Tastgrad. Bei positiven Widerstandswerten dauert das Laden länger als das Entladen. Der Tastgrad liegt daher immer über 50 %.

## Impulsdauer der monostabilen Kippstufe

Verbinde die Pins 6 und 7. Von diesem Punkt führt der Widerstand nach Plus und der Kondensator nach Masse. Ein kurzer Low-Impuls an Pin 2 startet den Ladevorgang von null auf zwei Drittel der Versorgungsspannung. Die Impulsdauer beträgt `ln(3) × R × C`, näherungsweise `1,1 × R × C`. Bei 10 kΩ und 10 µF sind das etwa **109,86 ms**.

Die Rechnung gilt für ideale Schaltschwellen und die Standardschaltung ohne zusätzliche Dioden. Bauteiltoleranzen, Leckströme und Schaltverzögerungen beeinflussen die Zeiten. Prüfe das Datenblatt deines Bausteins. Der [RC-Rechner](../rc-time-constant-calculator/) zeigt die Kondensatorspannung. Mit dem [LED-Vorwiderstandsrechner](../led-resistor-calculator/) bestimmst du den passenden Vorwiderstand.

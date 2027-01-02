## Welche Widerstände bestimmen die Ausgangsspannung des LM317?

Der LM317 hält die Spannung zwischen OUT und ADJ bei etwa 1,25 V. Schließe R1 zwischen OUT und ADJ und R2 zwischen ADJ und Masse an. Durch R1 fließen `1,25 / R1` Ampere. Durch R2 fließt zusätzlich der kleine Strom aus dem ADJ-Pin. Je größer R2 ist, desto stärker macht sich der zusätzliche Spannungsabfall bemerkbar.

- Für ein gegebenes Widerstandspaar berechnest du die Ausgangsspannung mit `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)`.
- Für eine gewünschte Ausgangsspannung berechnest du R2 mit `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)`.

Setze in den Formeln Widerstände in Ohm und Ströme in Ampere ein. Der Rechner erwartet Mikroampere, also entsprechen 50 µA einem Strom von 0,00005 A. Für eine Zielspannung von 1,25 V ist R2 null und ADJ liegt direkt an Masse.

## Wie nah kommst du an 5 V heran?

Bei R1 mit 240 Ω und einem typischen Strom von 50 µA am ADJ-Pin brauchst du für 5 V einen R2 von etwa **713,15 Ω**. Der nächste E24-Wert ist 680 Ω. Damit erhältst du **4,82567 V**. Bei gleichem Abstand wählt der Rechner den kleineren Widerstand. Für eine genauere Annäherung kannst du mit dem [Rechner für Widerstandskombinationen](../resistor-combination-calculator/) einen passenderen Wert suchen und das Widerstandspaar hier prüfen.

Mit R2 bei 720 Ω liefert die vereinfachte Formel 5 V, wenn du 0 µA eingibst. Bei 50 µA ergeben dieselben Widerstände **5,036 V**. Das sind Nennwerte. Die Referenzspannung, der Strom am ADJ-Pin und die Widerstandstoleranzen beeinflussen die gemessene Ausgangsspannung.

## Warum kann die gemessene Spannung abweichen?

Laut [LM317-Datenblatt von TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) kann bei einer Differenz von 40 V zwischen Ein- und Ausgang ein Mindestlaststrom von bis zu 10 mA erforderlich sein. Bei R1 mit 240 Ω fließen durch R1 nur etwa 5,21 mA. Ohne ausreichende Zusatzlast kann die Ausgangsspannung höher ausfallen als berechnet.

Damit der Regler die Spannung halten kann, muss die Eingangsspannung unter Umständen bis zu 3 V über der Ausgangsspannung liegen. Prüfe die zulässige Spannungsdifferenz, den Laststrom und die Leistungsgrenzen deines Bauteils. Die als Wärme abgegebene Leistung entspricht ungefähr dem Spannungsabfall mal Laststrom. Mit dem [Kühlkörperrechner](../heat-sink-calculator/) kannst du die Sperrschichttemperatur abschätzen.

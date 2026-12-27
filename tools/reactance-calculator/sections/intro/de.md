## Kapazitiven und induktiven Blindwiderstand berechnen

Wählen Sie **Kondensator** oder **Spule**, dann die gesuchte Größe und geben Sie die beiden bekannten Werte ein. Bei einem sinusförmigen Signal beschreibt der Blindwiderstand, wie ein Bauteil Wechselstrom durch Speichern und Zurückgeben von Energie entgegenwirkt. Sein Betrag wird in Ohm (Ω) gemessen.

- **Kondensator** — `X_C = 1 / (2πfC)`. Ein Kondensator mit 100 nF hat bei 1 kHz einen Blindwiderstand von etwa 1.591,55 Ω, bei 10 kHz nur 159,15 Ω. Mit dem [Kondensatorcode-Rechner](../capacitor-code-calculator/) können Sie eine Aufschrift wie 104 entschlüsseln.
- **Spule** — `X_L = 2πfL`. Eine Spule mit 10 mH hat bei 1 kHz etwa 62,83 Ω Blindwiderstand. Bei 10 kHz steigt dieser auf 628,32 Ω.

Die Formeln verwenden die Frequenz `f` in Hertz, die Kapazität `C` in Farad und die Induktivität `L` in Henry. Prüfen Sie die Einheit neben jedem Wert. Ein Mikrofarad (µF) entspricht 1.000 Nanofarad (nF).

## Bauteilwert oder Frequenz ermitteln

Um beispielsweise bei 1 kHz einen kapazitiven Blindwiderstand von 100 Ω zu erhalten, wählen Sie **Kapazität** und geben diese beiden Werte ein. Benötigt werden etwa 1,592 µF. Eine Spule mit demselben Betrag des Blindwiderstands bei dieser Frequenz benötigt etwa 15,92 mH.

Für die Frequenz verwenden Sie `f = 1 / (2πCX_C)` beim Kondensator oder `f = X_L / (2πL)` bei der Spule.

## Warum hat die Impedanz eines Kondensators ein Minuszeichen?

Der Rechner verwendet positive Beträge. In der üblichen Zeigerdarstellung hat ein Kondensator die Impedanz `Z = −jX_C`, eine Spule dagegen `Z = +jX_L`. Die imaginäre Einheit `j` beschreibt die Phasenverschiebung um eine Viertelperiode. In einer Reihenschaltung können sich diese entgegengesetzten Blindwiderstände aufheben. Untersuchen Sie Resonanz mit dem [RC- und RLC-Bode-Diagramm-Rechner](../rc-rlc-bode-plot/).

Bei stationärem Gleichstrom wirkt ein idealer Kondensator als Unterbrechung und eine ideale Spule als Kurzschluss. Verwenden Sie hier eine positive Frequenz. Reale Bauteile haben Widerstand und parasitäre Effekte, besonders nahe der Eigenresonanz. Prüfen Sie bei der Bauteilauswahl die Impedanzkurve des Herstellers.

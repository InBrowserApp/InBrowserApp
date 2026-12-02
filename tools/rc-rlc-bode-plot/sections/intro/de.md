## Den Frequenzgang eines RC- oder RLC-Filters darstellen

Wählen Sie einen Tiefpass, Hochpass oder Bandpass und geben Sie die Bauteilwerte in Einheiten wie kΩ, nF oder mH ein. Beide Bode-Diagramme verwenden dieselbe logarithmische Frequenzachse. Die Verstärkung in Dezibel zeigt, wie das Filter die Amplitude eines sinusförmigen Eingangssignals ändert. Die Phase in Grad zeigt die Verschiebung des Ausgangssignals gegenüber dem Eingangssignal. Verschieben Sie die Frequenzmarkierung oder geben Sie eine Frequenz ein, um die Werte genau abzulesen. Die Diagramme zeigen den Bereich um die Grenz- oder Resonanzfrequenz.

Im Schaltbild sehen Sie, an welchem Bauteil die Ausgangsspannung abgegriffen wird. Beim RC-Tiefpass liegt der Ausgang am Kondensator, beim RC-Hochpass am Widerstand. In einer RLC-Reihenschaltung liegt der Ausgang beim Tiefpass am Kondensator, beim Bandpass am Widerstand und beim Hochpass an der Spule.

## Grenzfrequenz, Resonanz und Bandbreite

Bei einem RC-Filter beträgt die Grenzfrequenz 1/(2πRC). Dort beträgt der Amplitudenfaktor gegenüber dem Durchlassbereich 1/√2, also etwa −3,01 dB. Ein Widerstand von 1 kΩ und ein Kondensator von 100 nF ergeben beispielsweise eine Grenzfrequenz von etwa 1,59 kHz. Die Phase an der Grenzfrequenz beträgt beim Tiefpass −45° und beim Hochpass +45°.

Bei einer RLC-Reihenschaltung heben sich induktiver und kapazitiver Blindwiderstand bei 1/(2π√(LC)) auf. Der Gütefaktor Q beträgt √(L/C)/R. Je höher Q ist, desto schmaler ist der Durchlassbereich des Bandpasses. Seine −3-dB-Bandbreite beträgt R/(2πL). Bei RLC-Tiefpass und RLC-Hochpass zeigt das Tool die Resonanzfrequenz der Reihenschaltung an. Die Verstärkung bei dieser Frequenz hängt von Q ab. Das Verstärkungsmaximum oder die Grenzfrequenz kann bei einer anderen Frequenz liegen.

## Was die Diagramme abbilden

Die Berechnung verwendet ideale Bauteile, eine Quelle ohne Innenimpedanz und einen unbelasteten Ausgang. Quellwiderstand, eine angeschlossene Last und Verluste in realen Bauteilen können den Frequenzgang insbesondere um die Resonanz verändern. Nutzen Sie die Kurven, um Werte zu vergleichen und Trends abzuschätzen, bevor Sie diese Einflüsse in das Schaltungsmodell aufnehmen oder an einem Prototyp messen.

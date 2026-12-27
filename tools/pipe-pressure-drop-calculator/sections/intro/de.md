## Wie viel Druck geht im Rohr verloren?

Geben Sie den bekannten Volumenstrom, den tatsächlichen Innendurchmesser und die Länge der geraden Rohrstrecke ein. Die absolute Rauheit ist ein Längenmaß. Die Nennweite kann vom Innendurchmesser abweichen. Korrosion und Ablagerungen können die Rauheit erhöhen. Für ein hydraulisch glattes Rohr setzen Sie die Rauheit auf null.

Fließen 60 L/min Wasser bei 20 °C durch ein 10 m langes Rohr mit 25 mm Innendurchmesser und 0,0015 mm Rauheit, beträgt die mittlere Geschwindigkeit etwa 2,04 m/s. Der Druckverlust von **17,43 kPa** entspricht **1,78 m** Wassersäule. Bei gleichem Durchfluss führt die doppelte Rohrlänge zum doppelten Verlust.

## Gleichung nach Darcy-Weisbach

Der Volumenstrom geteilt durch die Querschnittsfläche ergibt die Geschwindigkeit v. Für den Druckverlust in Pascal gilt `Δp = f × (L/D) × ρv²/2`. Länge L und Durchmesser D stehen in Metern, die Dichte ρ in kg/m³ und die Geschwindigkeit v in m/s. Teilen Sie den Druckverlust durch ρ und durch 9,80665 m/s², um die Verlusthöhe in Metern der jeweiligen Flüssigkeitssäule zu erhalten.

Die [Reynolds-Zahl](/de/tools/reynolds-number-calculator/) ergibt sich aus `Re = ρvD/μ`. Teilen Sie die dynamische Viskosität μ in mPa·s durch 1.000, um Pa·s zu erhalten. Für Wasser verwendet das Beispiel 998,2 kg/m³ und 1,002 mPa·s. Passen Sie bei anderen Flüssigkeiten oder Temperaturen beide Werte an.

- Unter 2.300 beträgt die Rohrreibungszahl nach Darcy `64/Re`.
- Zwischen 2.300 und 4.000 einschließlich können Störungen die Strömungsform verändern. Daher entfällt die Verlustberechnung.
- Über 4.000 löst der Rechner die Colebrook-Gleichung mit der Reynolds-Zahl und dem Verhältnis von Rauheit zu Durchmesser. Die Darcy-Reibungszahl ist viermal so groß wie die Fanning-Reibungszahl.

## Sind Rohrbögen und Höhenunterschiede berücksichtigt?

Die Berechnung gilt für eine stationäre, voll entwickelte Strömung einer newtonschen Flüssigkeit in einem vollständig gefüllten Kreisrohr mit konstantem Durchmesser. Die relative Rauheit ist hier auf 5 % begrenzt. Berücksichtigen Sie Verluste an Ventilen und Formstücken separat. Für Höhenunterschiede nutzen Sie den [Rechner für hydrostatischen Druck](/de/tools/hydrostatic-pressure-calculator/). Bei bekannter Geschwindigkeit hilft der [Rohrdurchflussrechner](/de/tools/pipe-flow-rate-calculator/) beim Ermitteln des Volumenstroms.

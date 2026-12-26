## dBu und dBV in Volt umrechnen

Prüfe den Ausgangspegel eines Audiointerfaces anhand der Eingangsspezifikation eines Mischpults oder Verstärkers. Gib den Pegel in seiner ursprünglichen Einheit ein. Um einen Messwert zurückzurechnen, ändere stattdessen die Effektivspannung.

Beide Skalen beschreiben Spannungsverhältnisse. Der Rechner verwendet die üblichen gerundeten Referenzen **0,775 V effektiv für 0 dBu** und **1 V effektiv für 0 dBV**. Manche Spezifikationen verwenden historisch etwa 0,7746 V für dBu; die letzten Stellen können daher abweichen.

- Aus dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- Aus dBV: `V RMS = 10^(dBV / 20)`.
- Aus Spannung: `Pegel = 20 × log₁₀(V RMS / Referenz)`. Null Volt hat keinen endlichen Dezibelpegel.

## Was unterscheidet +4 dBu von −10 dBV?

Ein professioneller Nennpegel von **+4 dBu** entspricht etwa **1,228 V effektiv**. Ein verbreiteter Consumer-Pegel von **−10 dBV** entspricht etwa **0,316 V effektiv**. Die Differenz beträgt etwa **11,79 dB**, weil die Referenzspannungen verschieden sind. Prüfe den maximalen Eingangspegel separat, um Clipping zu beurteilen.

## Eine Sinuswelle am Oszilloskop ablesen

Bei einer um null zentrierten Sinuswelle ist die Spitzenspannung die Effektivspannung mal `√2`. Die Spitze-Spitze-Spannung ist doppelt so hoch wie die Spitzenspannung. Eine Sinuswelle mit **2 Vpp** hat **1 V** Spitze und etwa **0,707 V** effektiv. Musik und andere Wellenformen können andere Verhältnisse haben.

Digitale dBFS-Werte benötigen einen Kalibrierwert des Interfaces für eine analoge Spannung. Der Schalldruck in dB SPL hängt auch vom Wandler ab. Nutze den [Ohmsches-Gesetz-Rechner](/de/tools/ohms-law-calculator/) mit Effektivspannung und Widerstand für die Leistung an einer ohmschen Last. Für Kopfhörerempfindlichkeit und Hörpegel nutze den [Kopfhörer-Leistungsrechner](/de/tools/headphone-power-calculator/).

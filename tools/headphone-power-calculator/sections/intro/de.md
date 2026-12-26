## Wie viel Leistung braucht mein Kopfhörer?

Suche Empfindlichkeit und Nennimpedanz deines kabelgebundenen Kopfhörers. Wähle die Einheit aus dem Datenblatt. **dB/mW** bezeichnet den Schalldruckpegel bei 1 Milliwatt, **dB/V** bei 1 Volt Effektivspannung. Die Auswahl bestimmt die Interpretation des eingegebenen Werts. Das Ergebnis zeigt den entsprechenden Wert in der anderen Einheit. Steht dort nur dB, kläre beim Hersteller, ob der Wert bei 1 mW oder 1 V gemessen wurde.

Gib den Zielpegel und eine Reserve für kurze Spitzen ein. 80 dB SPL mit 20 dB Reserve erfordern beispielsweise eine Ausgabe für 100 dB SPL. Dies ist ein Beispiel zur Verstärkerauslegung. Dauerhaft hohe Pegel können das Gehör schädigen.

## Von der Empfindlichkeit zu Milliwatt und Volt

Bei 100 dB/mW und 32 Ω sind für 100 dB SPL **1 mW pro Kanal** nötig. Das entspricht etwa 0,179 V und 5,59 mA effektiv. Die entsprechende Empfindlichkeit beträgt 114,95 dB/V. Bei gleicher Impedanz benötigt ein Kopfhörer mit 100 dB/V für denselben Pegel 1 V effektiv oder 31,25 mW.

R ist die Impedanz in Ohm und L der Zielpegel einschließlich Reserve. Für S in dB/mW ergibt sich die Leistung P in Milliwatt. Bei dB/V ziehe zunächst `10 × log₁₀(1000 / R)` ab, um S zu erhalten.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## DAC oder Kopfhörerverstärker vergleichen

Vergleiche das Ergebnis mit der Leistung pro Kanal bei gleicher Impedanz. Eine Angabe bei 32 Ω allein verrät nicht die Spannung bei 300 Ω. Spannung und Strom sind Effektivwerte für den gewählten Pegel. Momentane Signalspitzen können höher sein.

Die Schätzung betrachtet den Kopfhörer als ohmsche Last. Impedanz und Empfindlichkeit variieren mit Frequenz, Sitz und Messverfahren. Das Ergebnis misst weder die tatsächliche Belastung noch sagt es eine Lautstärkereglereinstellung voraus. Nutze den [Ohmsches-Gesetz-Rechner](/de/tools/ohms-law-calculator/) für elektrische Werte oder den [Dezibelrechner](/de/tools/decibel-calculator/) für unabhängige Schallpegel.

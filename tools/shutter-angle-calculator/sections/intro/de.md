## Verschlusswinkel und Verschlusszeit umrechnen

Wähle die Aufnahmebildrate der Kamera. Gib den Verschlusswinkel ein, um die Belichtungszeit zu berechnen, oder wähle Verschlusszeit und gib einen Bruch wie `1/50` ein, um den Winkel zu ermitteln. Der Vergleich zeigt, wie sich derselbe Winkel bei anderen Bildraten halten lässt. Wähle die nächstgelegene Kameraeinstellung und prüfe den tatsächlichen Winkel, falls die genaue Verschlusszeit nicht verfügbar ist.

Ein rotierender Filmverschluss belichtet jedes Bild durch eine Öffnung, die in Grad gemessen wird. Digitalkameras verwenden dieselbe Konvention, um den lichtempfindlichen Anteil jedes Bildintervalls zu beschreiben.

- Belichtungszeit in Sekunden = Verschlusswinkel ÷ (360 × Bilder pro Sekunde).
- Verschlusswinkel = Belichtungszeit in Sekunden × Bilder pro Sekunde × 360.

Bei 24 fps ergibt `1/50` s 172,8°. Bei 25 fps ergibt dieselbe Zeit 180°. Ein Winkel von 360° umfasst ein ganzes Bildintervall und ist die Obergrenze dieser Berechnung. Das Auslesen der Kamera kann die längste verfügbare Belichtungszeit begrenzen.

## Was bedeutet die 180°-Verschlussregel?

Bei 180° ist der Verschluss während der Hälfte jedes Bildintervalls offen. Bei 24 fps sind das `1/48` s, etwa 20,83 ms; bei 60 fps `1/120` s. Wenn du für Zeitlupe mit 120 fps aufnimmst und mit 24 fps wiedergibst, verwende im Rechner **120 fps**. Bei 180° ergibt sich dann `1/240` s.

Ein kleinerer Winkel verringert Bewegungsunschärfe und Lichteinfall. Ein größerer Winkel erzeugt bei gleicher Bildrate mehr Unschärfe. Die 180°-Regel ist ein Ausgangspunkt. Teste bei der tatsächlichen Beleuchtung: Gedimmte LEDs und netzbetriebene Leuchten können auch bei 180° flimmern.

## Gebrochene Bildraten

Die Vorgaben 23,976, 29,97 und 59,94 fps verwenden `24000/1001`, `30000/1001` und `60000/1001` fps. Bei einer benutzerdefinierten Bildrate gilt der eingegebene Wert. Beispielsweise ergeben 180° bei der Vorgabe 23,976 etwa `1/47,952` s.

Mit dem [SMPTE-Timecode-Rechner](/de/tools/timecode-calculator/) kannst du Bildnummern in Positionen auf der Zeitleiste umrechnen. Ist das Bild bei der gewählten Verschlusszeit zu hell, zeigt der [ND-Filter-Rechner](/de/tools/nd-filter-calculator/), wie viel Licht ein Filter durchlässt.

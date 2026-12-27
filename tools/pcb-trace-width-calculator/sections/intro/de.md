## Leiterbahnbreite wählen

Geben Sie Dauerstrom, Kupferdicke und zulässigen Temperaturanstieg ein. Vergleichen Sie Außen- und Innenlagen vor dem Verlegen einer Versorgungsleitung. Wählen Sie **Strom berechnen**, um eine vorhandene Leiterbahn anhand ihrer schmalsten Stelle in Millimetern oder mil zu prüfen. Ein mil entspricht 0,001 Zoll oder 0,0254 mm.

Ziehen Sie die Umgebungstemperatur von der gewünschten Leiterbahntemperatur ab. Bei 40 °C Umgebung und 50 °C Zieltemperatur geben Sie 10 °C ein. Das Kupfergewicht wird in Unzen pro Quadratfuß angegeben. Die Vorgaben verwenden 35 µm pro oz/ft². Wählen Sie eine eigene Dicke, wenn der Hersteller einen anderen fertigen Wert angibt.

## Beispiel für eine 2-A-Leiterbahn

Bei 35 µm Kupfer und 10 °C Temperaturanstieg beträgt die Schätzung **0,78144 mm** für eine Außenlage und **2,0329 mm** für eine Innenlage. Das Modell nimmt an, dass Oberflächenbahnen Wärme leichter abgeben. Runden Sie auf ein praktikables Verlegeraster auf und prüfen Sie Engstellen im [Gerber-Betrachter](../gerber-viewer/).

## Formel und Grenzen

Die übliche IPC-2221-Kurvennäherung lautet `I = k × ΔT^0.44 × A^0.725`. Der Strom I wird in Ampere, ΔT in Grad Celsius und die Kupferquerschnittsfläche A in Quadratmil angegeben. Der Koeffizient k beträgt 0,048 für Außenlagen und 0,024 für Innenlagen. Zur Breitenberechnung wird nach der Fläche aufgelöst und durch die Kupferdicke in mil geteilt.

Der Rechner kennzeichnet Extrapolationen über 400 mil Breite, 35 A außen oder 17,5 A innen, außerhalb von 10–100 °C Temperaturanstieg oder 0,5–3 oz/ft² Kupfer. Auch innerhalb dieser Bereiche können benachbarte Flächen, Luftstrom, Durchkontaktierungen und der Aufbau die Temperatur ändern. Prüfen Sie kritische Entwürfe anhand von IPC-2152 und testen Sie die tatsächliche Platine.

Diese thermische Schätzung legt keinen zulässigen Spannungsabfall fest. Lange Leiterbahnen können mehr Kupfer benötigen. Prüfen Sie den Abfall bei bekanntem Leiterbahnwiderstand mit dem [ohmschen Gesetz](../ohms-law-calculator/).

## Wie viel Filament ist noch auf der Spule?

Entferne Clips und Adapter und wiege die Spule samt Restfilament. Das Leergewicht (Tara) findest du beim Hersteller oder durch Wiegen einer baugleichen leeren Spule. Das aufgedruckte Nettogewicht ist die ursprüngliche Filamentmenge und eignet sich daher nicht als Tara.

Ziehe das Leergewicht vom Messwert ab. Bei 500 g Gesamtgewicht und 200 g Leergewicht bleiben **300 g Filament**. Gibt der Slicer 325 g an, fehlen 25 g. Rechne für dieses Material Stützen, Brim und das Spülen der Düse mit ein. Plane bei knappen Mengen eine Reserve für Messfehler und das nicht mehr einziehbare Filamentende ein.

## Filamentgewicht in Länge umrechnen

Wähle das Material und prüfe den Filamentdurchmesser auf der Spule. Die voreingestellten Dichten sind Näherungswerte. Wähle für Mischungen und gefüllte Filamente die eigene Dichte und übernimm den Wert aus dem Datenblatt.

Ein Meter rundes Filament mit dem Durchmesser `d` in Millimetern hat ein Volumen von `π × (d / 2)²` cm³. Multipliziere es mit der Dichte in g/cm³, um die Gramm pro Meter zu erhalten. Teile das Restgewicht in Gramm durch diesen Wert. Bei PLA mit 1,75 mm Durchmesser und 1,24 g/cm³ Dichte entsprechen 300 g etwa **100,59 m**. Durchmesser und Dichte beeinflussen die berechnete Länge, das gemessene Gewicht bleibt gleich.

Prüfe die Druckbahnen im [G-Code-Viewer](../gcode-viewer/) oder kalkuliere den Auftrag mit dem [3D-Druckkostenrechner](../3d-printing-cost-calculator/).

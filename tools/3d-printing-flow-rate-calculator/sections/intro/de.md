## Wie viel Kunststoff wird pro Sekunde extrudiert?

Verwende die Linienbreite aus dem Slicer. Sie kann vom Düsendurchmesser abweichen. Gib die Schichthöhe und die Geschwindigkeit beim Drucken einer Linie in mm/s ein. Leerfahrten zählen nicht. Der Volumenstrom in mm³/s gibt an, wie viel geschmolzener Kunststoff pro Sekunde austritt. Bei einem Extrusionsmultiplikator von 100 % verwendet der Slicer das Sollvolumen. Ein anderer Prozentsatz verändert die extrudierte Menge.

Bei rechteckigem Querschnitt ergibt Linienbreite mal Schichthöhe die Fläche. Multipliziere sie mit der Geschwindigkeit für den Volumenstrom. Bei 0,45 mm Breite, 0,2 mm Höhe und 100 mm/s ergeben sich 0,09 mm² und 9 mm³/s.

## Welche Geschwindigkeit schafft dein Hotend?

Teile den gemessenen maximalen Volumenstrom durch die Fläche. Bei gleichen Abmessungen ergeben 12 mm³/s rund 133,33 mm/s. Verdoppelst du nur die Schichthöhe, halbiert sich im Rechteckmodell die mögliche Geschwindigkeit. Prüfe breitere Fülllinien und dickere erste Schichten separat.

Das Limit ist ein Beispiel. Teste mit deiner Düse, deinem Filament und deiner Temperatur und plane eine Reserve für gleichmäßige Extrusion ein. Beschleunigung, Kühlung und kurze Wege können die tatsächliche Geschwindigkeit senken. Prüfe die Druckbahnen im [G-Code-Betrachter](../gcode-viewer/). Den Vorrat auf der Spule kannst du mit dem Werkzeug [Restfilament berechnen](../remaining-filament-calculator/) ermitteln.

## Wann sind abgerundete Enden sinnvoll?

Manche Slicer stellen den Querschnitt einer auf die vorige Schicht gedrückten Linie als Rechteck mit zwei seitlichen Halbkreisen dar. Bei Breite w und Höhe h beträgt die Fläche `(w − h) × h + π × h² / 4`. Im Beispiel ergibt das rund 8,14 mm³/s. Wähle das Modell deines Slicers. Frei gespannte Brücken haben einen anderen Querschnitt.

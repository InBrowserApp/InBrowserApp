## STEP oder STP in Wavefront OBJ umwandeln

Wähle **Datei öffnen** oder ziehe ein `.step`- oder `.stp`-Modell in den Konverter. Exportiere eine Baugruppe mitsamt ihren Bauteilen vor der Umwandlung in eine einzige STEP-Datei. Mit **Beispiel ausprobieren** wandelst du einen Montagewinkel um. Lade die `.obj`-Datei herunter und öffne sie im [OBJ-Betrachter](../obj-viewer/) oder in deinem 3D-Modellierungsprogramm. Die Umwandlung läuft lokal im Browser.

## Positionen, Maßstab und Achsen beibehalten

OBJ speichert Koordinaten ohne Einheit. Dieser Konverter gibt sie in Millimetern aus. Eine 60 mm lange Kante hat im OBJ daher eine Koordinatenlänge von 60. Wähle beim Import Millimeter oder passe den Maßstab an, wenn dein Projekt Meter verwendet. Die Achsen des STEP-Modells und die Positionen der Bauteile bleiben erhalten. Falls dein Programm beim Import nach der Vertikalachse fragt, wähle die Ausrichtung des Ausgangsmodells.

## Was die OBJ-Datei übernimmt

Der Konverter zerlegt unterstützte CAD-Flächen in Dreiecke, speichert exportierte Bauteile als benannte Objekte und übernimmt, sofern verfügbar, die Normalen an den Eckpunkten. Gekrümmte Flächen werden durch Dreiecke angenähert. Bewahre die STEP-Datei auf, wenn du die ursprüngliche CAD-Geometrie bearbeiten oder vermessen möchtest. Die `.obj`-Datei enthält die Geometrie. Falls du auch unterstützte Farben von Körpern und Flächen in einer Datei speichern möchtest, nutze den [STEP-zu-GLB-Konverter](../step-to-glb-converter/).

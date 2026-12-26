## Einen Lochkreis anlegen

Der Lochkreisdurchmesser (PCD) ist der Durchmesser des Kreises durch die **Mittelpunkte** der Bohrungen. Der Außendurchmesser eines Flansches kann deutlich größer sein. Gib den Lochkreisdurchmesser und die Anzahl der gleichmäßig verteilten Bohrungen ein und passe die Mittelpunktkoordinaten an den Ursprung deiner Zeichnung an.

Der erste Winkel wird von der positiven X-Achse zur positiven Y-Achse gemessen. Bei 0° liegt die erste Bohrung rechts, bei 90° oben. Eine Änderung der Nummerierungsrichtung lässt die erste Bohrung unverändert. Die Tabelle zeigt Winkel immer gegen den Uhrzeigersinn ab der positiven X-Achse.

## Lochkreisdurchmesser aus benachbarten Bohrungen ermitteln

Miss die gerade Strecke zwischen zwei benachbarten Mittelpunkten, nicht den Bogen am Rand. Bei gleich großen Bohrungen kannst du entlang der Verbindungslinie der Mittelpunkte über die beiden äußeren Ränder messen und einen Bohrungsdurchmesser abziehen. Das funktioniert auch bei ungerader Bohrungszahl.

Für N Bohrungen beträgt der Winkelschritt 360° / N. Der Abstand benachbarter Mittelpunkte ist PCD × sin(180° / N). Teile diesen Abstand durch denselben Sinus, um den PCD zu erhalten. Sechs Bohrungen mit 50 mm Abstand ergeben einen PCD von 100 mm und einen Winkelschritt von 60°.

## Koordinaten vor der Bearbeitung prüfen

Für den Winkel θ und den Radius R = PCD / 2 addiere R × cos(θ) zum Mittelpunkt X und R × sin(θ) zum Mittelpunkt Y. Liegt der Mittelpunkt im Beispiel bei (0; 0), befinden sich die ersten beiden Bohrungen bei 0° und 60° an den Positionen (50; 0) und ungefähr (25; 43,30127) mm.

Kopiere die Tabelle oder speichere sie als CSV. Bei angegebenem Bohrungsdurchmesser enthält die DXF-Datei nur die Bohrungskreise in den gewählten Einheiten. Prüfe sie im [DXF-Betrachter](../dxf-viewer/) und gleiche Maßstab, Randabstände und Freiräume mit deiner Zeichnung ab. Der Rechner dimensioniert keine Befestigungselemente und prüft keine Tragfähigkeit. Für Umfang und Fläche nutze den [Kreisrechner](../circle-calculator/).

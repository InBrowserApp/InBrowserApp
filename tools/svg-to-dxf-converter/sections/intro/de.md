## SVG-Konturen in DXF umwandeln

Öffne eine Vektordatei mit der Endung `.svg`, ziehe sie in den Konverter oder probiere das Beispiel mit der Montageplatte aus. Prüfe die Vorschau und die Konturmaße, wähle Millimeter oder Zoll und klicke auf **DXF herunterladen**. Die ASCII-DXF-Datei enthält bearbeitbare Polylinien. Du kannst sie in einem CAD-Programm öffnen, um Zeichnungen für einen Laserschneider oder eine CNC-Fräse vorzubereiten.

## Wie bleibt der Maßstab der SVG-Datei erhalten?

Der Konverter positioniert die Geometrie anhand der SVG-Seitengröße und des Attributs `viewBox`. Pixelmaße werden mit 96 Pixeln pro Zoll umgerechnet. Eine 96 Pixel breite Kontur wird beispielsweise als 25,4 mm oder 1 Zoll breit exportiert. Ein Wechsel der Einheit ändert die Koordinatenwerte und die Einheit der DXF-Datei. Die realen Abmessungen bleiben dabei gleich. Prüfe die Maße vor der Bearbeitung in deinem CAD-Programm oder in der Schneidesoftware.

## Welche Elemente werden umgewandelt?

Pfade, Rechtecke, Kreise, Ellipsen, Linien und Polygone werden zu Polylinien. Der Konverter wendet die SVG-Attribute `transform` von Gruppen an. Geschlossene Konturen bleiben geschlossen. Kurven werden durch kurze Geradenabschnitte angenähert, damit sich die Datei in Programmen mit Polylinien-Unterstützung öffnen lässt. Die Vorschau zeigt diese Geometrie ohne die Farben, Füllungen und Strichstärken der SVG-Datei.

Wandle Text und verknüpfte Symbole im Vektoreditor in Pfade um, bevor du die SVG-Datei öffnest. Rasterbilder, zugeschnittene oder maskierte Inhalte, verschachtelte SVG-Dateien und per CSS positionierte Formen werden übersprungen. Exportiere Geometrie, die CSS verwendet, in deinem Editor als Pfade, damit sie übernommen wird. Prüfe die exportierte Zeichnung im [DXF-Betrachter](../dxf-viewer/) oder verwende für die Umwandlung in die Gegenrichtung den [DXF-zu-SVG-Konverter](../dxf-to-svg-converter/).

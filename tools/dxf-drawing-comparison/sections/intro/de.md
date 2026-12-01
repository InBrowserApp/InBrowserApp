## Zwei Versionen einer DXF-Zeichnung vergleichen

Öffne die frühere ASCII-DXF-Datei unter **Ursprüngliche Zeichnung** und die neuere unter **Überarbeitete Zeichnung**, oder ziehe die Dateien in die jeweiligen Felder. Der Vergleich beginnt, sobald beide Dateien ausgewählt sind. Im Beispiel siehst du eine überarbeitete Montageplatte mit einer verschobenen Bohrung und einem neuen Langloch. Beide Zeichnungen werden auf deinem Gerät verarbeitet.

## Unterschiede in der Überlagerung erkennen

Hinzugefügte Geometrie erscheint in Grün, entfernte Geometrie rot gestrichelt und übereinstimmende Geometrie in Grau. Blende einzelne Gruppen aus, um überlappende Änderungen besser zu erkennen. Vergrößere und verschiebe die Ansicht, um Details zu prüfen. Mit **Zeichnung einpassen** kehrst du zur vollständigen Überlagerung zurück. Unter **Änderungen nach Layer** siehst du, wo Änderungen liegen. Die Zahlen beziehen sich auf dargestellte Formen und Liniensegmente. Ein einzelnes CAD-Objekt kann mehrere Segmente beitragen.

## Zeichnungsversionen aufeinander ausrichten

Die Überlagerung verwendet den Ursprung im Modellbereich und die Zeichnungskoordinaten. Wenn beide Dateien Einheiten angeben, berücksichtigt der Vergleich die Maßstäbe beider Einheiten. Ist mindestens eine Datei einheitenlos, werden die Koordinaten in denselben Zeichnungseinheiten verglichen. Bei einem verschobenen oder gedrehten Bauteil erscheint die bisherige Geometrie als entfernt und die neue als hinzugefügt.

Der Vergleich erfasst sichtbare und unterstützte 2D-Geometrie im Modellbereich. Dazu gehören Linien, Kurven, Blöcke, Füllungen und Beschriftungen in Konturform. Prüfe Layouts aus dem Papierbereich und externe Referenzen in deinem CAD-Programm. Verwende den [DXF-Betrachter](../dxf-viewer/), um eine einzelne Zeichnung zu prüfen, oder wandle eine AutoCAD-Zeichnung vor dem Vergleich mit dem [DWG-zu-DXF-Konverter](../dwg-to-dxf-converter/) um.

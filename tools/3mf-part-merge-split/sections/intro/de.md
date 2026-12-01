## 3MF-Bauteile zu einer Baugruppe zusammenfügen

Wähle **Bauteile zusammenfügen** und öffne eine oder mehrere `.3mf`-Dateien. Das Werkzeug fasst die platzierten Objekte zu einer einzigen 3MF-Baugruppe zusammen und behält ihre Positionen, Drehungen und Größen bei. Bauteile, die beispielsweise in einem CAD-Programm passend zueinander platziert wurden, behalten ihre Anordnung in der neuen Datei. Wähle **3MF herunterladen**, um die Baugruppe zu speichern. Mit dem Beispiel kannst du den Ablauf mit mehreren Bauteilen ausprobieren.

## Eine 3MF-Datei in einzelne Bauteile aufteilen

Wähle **Bauteile trennen** und öffne eine 3MF-Datei. Jedes für den Druck platzierte Objekt wird als eigene Datei gespeichert. Enthält die Druckanordnung nur eine Baugruppe aus Komponenten, trennt das Werkzeug ihre unmittelbaren Komponenten und behält deren endgültige Anordnung bei. Ist dasselbe Objekt mehrfach platziert, können die einzelnen Instanzen separat heruntergeladen werden. Ein als einzelnes Objekt gespeichertes Netz bleibt zusammen. Speichere ein Bauteil einzeln oder wähle **Bauteile als ZIP herunterladen**, um alle gemeinsam zu speichern.

## Abmessungen, Anordnung und Materialien erhalten

Die exportierten Dateien verwenden Millimeter und behalten die tatsächlichen Abmessungen der Ausgangsmodelle bei. Ein 1 Zoll breites Bauteil ist nach dem Export beispielsweise 25,4 mm breit. Das Werkzeug erhält die Netzgeometrie, die Anordnung der Komponenten und unterstützte 3MF-Materialressourcen wie Grundfarben und Texturen. Slicer-Profile und Druckereinstellungen legst du beim Import des Ergebnisses fest. Die gesamte Verarbeitung läuft auf deinem Gerät.

Im [3MF-Betrachter](../3mf-viewer/) kannst du die exportierte Baugruppe oder ein einzelnes Bauteil prüfen. [Spezifikationen des 3MF-Formats](https://3mf.io/spec/) · [PrusaSlicer-Anleitung zu Teilen und Objekten](https://help.prusa3d.com/article/split-to-objects-parts_1751)

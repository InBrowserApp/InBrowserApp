## Ein MBTiles-Archiv in PMTiles v3 umwandeln

Öffne eine `.mbtiles`-Datei. Prüfe Kachelformat, Kachelanzahl, Zoomstufenbereich und Größe der Ausgabedatei, bevor du das erzeugte `.pmtiles`-Archiv herunterlädst. An der mitgelieferten Hafenkarte kannst du die Umwandlung ausprobieren. Das Archiv wird auf deinem Gerät verarbeitet.

## Vorhandene Kartenkacheln übernehmen

Der Konverter ändert, wie die Kacheln im Archiv gespeichert werden. Karteninhalt und Abdeckung bleiben erhalten. Unterstützt werden MVT-Vektorkacheln und Rasterkacheln in PNG, JPEG, WebP oder AVIF. Quellenangaben, Angaben zu Vektorlayern und andere Kartenmetadaten werden übernommen. Verwende ein Archiv mit einem einzigen Kachelformat und Zoomstufen von 0 bis 26. Das Archiv darf bis zu 128 MiB groß sein und höchstens 100.000 Kacheln enthalten.

## Die PMTiles-Datei im Web verwenden

PMTiles speichert Kachelindex und Kartendaten in einer Datei. Kartensoftware wie MapLibre kann bei einem Host, der HTTP-Bereichsanfragen unterstützt, gezielt die Bytes der gerade sichtbaren Kacheln abrufen. Öffne die Ausgabedatei im PMTiles-Betrachter, um das Archiv vor der Veröffentlichung zu prüfen.

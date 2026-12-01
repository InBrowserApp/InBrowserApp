## Eine MBTiles-Datei öffnen

Wähle eine `.mbtiles`-Datei oder ziehe sie in den Betrachter. Das SQLite-Archiv öffnet sich in deinem Browser. Die Karte startet am gespeicherten Mittelpunkt oder passt den Ausschnitt an die Kachelabdeckung an. Verschiebe oder zoome die Karte und wähle **Gesamte Abdeckung anzeigen**, um zum Datensatz zurückzukehren. Mit dem Beispiel kannst du Vektorlayer ausprobieren, bevor du deine eigene Datei öffnest.

## Rasterbilder und Vektorkacheln

Rasterarchive enthalten fertige Bilder, etwa Kacheln im Format PNG, JPEG, WebP oder AVIF. Vektorarchive enthalten Mapbox Vector Tiles (MVT, häufig als PBF gekennzeichnet). Der Betrachter verwendet einen einfachen Vorschau-Stil, daher können Farben und Beschriftungen von der Originalkarte abweichen. Blende Vektorlayer ein oder aus, um einzelne Objekte leichter zu finden. Wähle ein Objekt aus, um seine Attribute zu lesen.

## Zoomstufen und Abdeckung prüfen

Die Archivdetails zeigen Kachelformat, verfügbare Zoomstufen und geografische Ausdehnung. Ein leerer Ausschnitt kann bedeuten, dass dort keine Kacheln vorliegen. Zeige die gesamte Abdeckung an und zoome innerhalb des verfügbaren Bereichs, um Kacheln zu finden. Abdeckung und Zoomstufen beziehen sich auf das gesamte Archiv. Einzelne Gebiete können weniger Zoomstufen haben.

## Eine Karte ohne Upload öffnen

Deine MBTiles-Datei bleibt in deinem Browser. Der Betrachter liest die SQLite-Datenbank im Hintergrund. Bei sehr großen Dateien kann der verfügbare Browser-Arbeitsspeicher die Anzeige begrenzen. Die Vorschau verwendet die Kacheln aus deinem Archiv und lädt keine externe Grundkarte.

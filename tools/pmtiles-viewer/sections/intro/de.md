## Eine PMTiles-Datei öffnen

Wähle eine lokale `.pmtiles`-Datei oder ziehe sie in den Betrachter, um die Karte zu öffnen. Die Karte startet am gespeicherten Mittelpunkt oder passt den Ausschnitt an die Grenzen des Archivs an. Verschiebe oder zoome die Karte, um die Kacheln zu erkunden. Wähle **Gesamte Abdeckung anzeigen**, um zum Gebiet in der Datei zurückzukehren, oder probiere am Beispiel aus, welche Layer und Attribute du prüfen kannst.

## Was die Vorschau zeigt

PMTiles v3 speichert die Kacheln einer Karte in einer einzigen Datei. Die Vorschau zeigt Rasterkacheln in den Formaten PNG, JPEG, WebP und AVIF sowie Mapbox Vector Tiles (MVT) und MapLibre Vector Tiles (MLT) an. Der Betrachter nutzt einen einfachen Stil für Vektordaten. Blende Layer ein oder aus, um bestimmte Objekte leichter zu finden. Wähle ein Objekt aus, um seine Attribute zu sehen.

## Ein Archiv vor der Veröffentlichung prüfen

Prüfe die gespeicherten Grenzen, das Kachelformat und den Zoomstufenbereich, damit du das gewünschte Gebiet und die passenden Detailstufen veröffentlichst. Der Zoomstufenbereich gilt für das gesamte Archiv. Einzelne Teilgebiete können leer sein oder weniger Zoomstufen enthalten, wenn ihre Kacheln beim Export ausgelassen wurden. Das Archiv kann unkomprimierte oder gzip-komprimierte Daten enthalten.

## Kacheln bei Bedarf laden

Der Betrachter liest den PMTiles-Index und lädt beim Verschieben oder Zoomen nur die benötigten Kacheln aus der ausgewählten Datei. Für die Vorschau muss also nur ein Teil des Archivs im Arbeitsspeicher liegen. Deine Datei bleibt im Browser. Die Vorschau verwendet ihre Kacheln ohne externe Grundkarte.

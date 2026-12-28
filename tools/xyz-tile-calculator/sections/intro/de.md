## Eine XYZ-Kachel anhand von Koordinaten finden

Gib Dezimalkoordinaten in der Reihenfolge Breitengrad, Längengrad ein und wähle eine Zoomstufe. Um einen Offline-Cache-Eintrag zu prüfen, wechsle zum Reiter XYZ-Kachel und füge einen Pfad wie `18/232798/103246.png` ein. Der Rechner verwendet Web Mercator und fordert keine Kartenbilder an.

Beispielsweise liegt `35.6590699, 139.7006793` in Tokio bei Zoomstufe 18 in `18/232798/103246`. Der TMS-Pfad desselben Gebiets ist `18/232798/158897`. Mit dem [MBTiles-Viewer](/de/tools/mbtiles-viewer/) oder [PMTiles-Viewer](/de/tools/pmtiles-viewer/) kannst du ein Archiv untersuchen.

## Warum unterscheiden sich XYZ- und TMS-Zeilen?

Bei Zoomstufe `z` hat die Welt `2^z` Spalten und ebenso viele Zeilen. Die Spalten steigen nach Osten. XYZ-Zeilen beginnen am Nordrand und steigen nach Süden. Das globale Web-Mercator-TMS-Raster zählt von Süden, daher gilt `TMS y = 2^z − 1 − XYZ y`.

Ein Quadkey codiert den Pfad durch vier Quadranten je Ebene. Seine Länge entspricht der Zoomstufe. Führende Nullen bleiben erhalten. Bei Zoomstufe null ist die einzige Kachel `0/0/0` und der Quadkey leer.

## Wie sind die Grenzen zu lesen?

Der Mittelpunkt ist der in Breiten- und Längengrad umgerechnete Mittelpunkt im projizierten Raum. Die Bounding Box enthält WGS84-Grad in der Reihenfolge West, Süd, Ost, Nord. Für projizierte Meter verwende den [Koordinatentransformator](/de/tools/epsg-coordinate-transformer/).

Auf einer inneren Grenze gilt die Kachel östlich oder südlich davon. Der Längengrad −180° verwendet die erste Spalte und +180° die letzte. Breitengrade außerhalb von etwa ±85.051129° werden auf das Web-Mercator-Quadrat begrenzt. Siehe die [OpenStreetMap-Kachelformeln](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).

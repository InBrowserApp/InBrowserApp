## GeoPackage in GeoJSON umwandeln

Öffne eine `.gpkg`-Datei und wähle einen Vektorlayer oder eine Attributtabelle aus. Das Werkzeug zeigt räumliche Objekte auf einer Karte und bereitet die ausgewählten Daten als GeoJSON-FeatureCollection auf. Koordinaten aus unterstützten Systemen werden in Längen- und Breitengrade in WGS 84 umgerechnet. Attributtabellen werden als Objekte mit dem Geometriewert `null` exportiert.

## GeoJSON in GeoPackage umwandeln

Öffne eine `.geojson`- oder `.json`-Datei mit Koordinaten in WGS 84. Du kannst eine FeatureCollection, ein einzelnes Feature oder eine eigenständige Geometrie verwenden. Das Werkzeug erstellt ein GeoPackage mit einem Vektorlayer, das du in einem Desktop-GIS öffnen kannst. Die Datei enthält Geometrien, Eigenschaften und die Definition des Koordinatensystems WGS 84.

## Wie Koordinaten und Eigenschaften gespeichert werden

Höhenwerte bleiben erhalten, wenn die Geometrie eine Z-Koordinate hat. Beim GeoJSON-Export bestehen die Koordinaten aus Längen- und Breitengrad sowie, falls vorhanden, einem Höhenwert. Objekte und Arrays in GeoJSON-Eigenschaften werden im GeoPackage als JSON-Text gespeichert. Enthält ein GeoPackage-Feld Binärdaten, speichert GeoJSON sie als Base64-Text. Bei Namenskonflikten oder reservierten Namen passt das Werkzeug die Eigenschaftsnamen an die GeoPackage-Spalten an. Ursprüngliche GeoJSON-Objekt-IDs speichert es in einer eigenen Spalte. Die Vorschau kann bei großen Layern nur einen Ausschnitt zeigen. Der Download enthält den vollständigen ausgewählten Layer.

## Dateien ohne Upload konvertieren

Beide Konvertierungsrichtungen laufen in deinem Browser. Probiere das Beispiel mit mehreren GeoPackage-Layern aus oder öffne eine eigene Datei und lade das Ergebnis herunter.

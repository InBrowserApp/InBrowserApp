## Ein Shapefile in GeoJSON umwandeln

Öffne ein Shapefile-ZIP oder wähle die zugehörigen Dateien gemeinsam aus. Die Datei `.shp` enthält die Geometrien, die Datei `.dbf` die Attribute. Füge die `.prj`-Datei hinzu, damit der Konverter die Koordinaten nach WGS 84 umprojizieren kann. Liefert der Datensatz eine `.cpg`-Datei mit der Zeichenkodierung der Textattribute mit, wähle auch diese aus. Ohne Projektionsdatei werden Koordinaten im gültigen Längen- und Breitengradbereich als WGS 84 behandelt. Enthält die Eingabe mehrere Layer, wähle einen aus, prüfe die Vorschau und lade seine GeoJSON-Datei herunter.

## GeoJSON in ein Shapefile-ZIP umwandeln

Öffne GeoJSON mit WGS-84-Koordinaten in der Reihenfolge Längengrad, Breitengrad. Lade das ZIP herunter und entpacke die enthaltenen Dateien in denselben Ordner, bevor du die `.shp`-Datei in einem GIS öffnest. Jeder Layer enthält Geometrien, einen Index, eine DBF-Attributtabelle, eine Projektionsdatei für WGS 84 und eine Datei für die UTF-8-Kodierung. Enthält GeoJSON verschiedene Geometrietypen, werden Punkte, Linien und Polygone in separate Layer geschrieben. GeoJSON-Objekte ohne Geometrie werden übersprungen.

## Was ändert sich bei der Konvertierung?

Jeder Shapefile-Layer verwendet einen Geometrietyp. DBF begrenzt Feldnamen auf 10 Byte. Lange Namen können gekürzt werden. Komplexe GeoJSON-Attributwerte können anders dargestellt werden oder entfallen. Das exportierte Shapefile verwendet zweidimensionale Geometrien. Bewahre die Quelldatei auf, wenn du die ursprünglichen Feldnamen, verschachtelte Werte oder Höhenangaben brauchst. Die gesamte Umwandlung findet in deinem Browser statt.

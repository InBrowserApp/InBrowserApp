## TopoJSON in GeoJSON umwandeln

Öffne eine `.topojson`- oder `.json`-Datei. Exportiere alle benannten Objekte als eine GeoJSON-FeatureCollection oder lade ein ausgewähltes Objekt einzeln herunter. Der Konverter löst gemeinsam genutzte Linienzüge (Arcs) in Koordinaten für die einzelnen GeoJSON-Objekte auf und wendet die in der TopoJSON-Datei gespeicherte Transformation an.

## GeoJSON in TopoJSON umwandeln

Öffne eine GeoJSON-FeatureCollection, ein einzelnes Feature oder eine eigenständige Geometrie. Der Konverter erstellt eine TopoJSON-Topologie mit einem benannten Objekt und verwendet dieselben Linienzüge entlang gemeinsamer Grenzen. Die Koordinatengenauigkeit entspricht der Quelldatei. Eigenschaften und Objekt-IDs bleiben an die Geometrien gebunden. Verläufe mit zusätzlichen Koordinatenwerten wie der Höhe verwenden dieselben Linienzüge, wenn sie vollständig übereinstimmen.

## Wann sich welches Format eignet

TopoJSON fasst verbundene Geometrien über gemeinsame Linienzüge zusammen. Das eignet sich für Karten mit angrenzenden Gebieten und gemeinsamen Grenzen. In GeoJSON hat jedes Objekt eigene Koordinaten. Das Format lässt sich in Karteneditoren, GIS-Anwendungen und Webkarten verwenden. Probiere das Beispiel mit benachbarten Bezirken und einem separaten Objekt für Stationen aus.

## Ergebnis ansehen und herunterladen

Die Karte zeigt eine Vorschau der Objekte mit geografischen Koordinaten. Der Download enthält die gesamte Auswahl, auch Datensätze außerhalb der Kartenvorschau. Die Konvertierung verwendet die Koordinaten deiner Datei und läuft lokal im Browser.

## So reprojizierst du Shapefiles

Öffne ein oder mehrere ZIP-Archive mit Shapefiles oder wähle die .shp-, .dbf-, .shx- und .prj-Dateien gemeinsam aus. Die zugehörigen Dateien eines Datensatzes tragen denselben Grundnamen. Lass das Feld „Quellkoordinatensystem“ leer, um die .prj-Datei des jeweiligen Datensatzes zu verwenden. Fehlt die .prj-Datei oder ist sie fehlerhaft, gib das Quellkoordinatensystem selbst ein. Wähle ein Zielkoordinatensystem und klicke auf „Datensätze reprojizieren“.

## Was sich in der Ausgabe ändert

Die Reprojektion ändert X und Y, aktualisiert den Geometrieindex und schreibt das Zielkoordinatensystem in eine neue .prj-Datei. Die vorhandenen .dbf-Attribute, die Zeichenkodierung aus der .cpg-Datei sowie die Z- und M-Werte bleiben erhalten. Verwende einen unterstützten EPSG-Code, eine PROJ-Zeichenfolge oder eine WKT-Definition für ein horizontales Koordinatensystem.

## So verwendest du das heruntergeladene ZIP

Lade einen einzelnen Datensatz oder alle Datensätze zusammen als ZIP herunter. Entpacke das Archiv und öffne die .shp-Datei zusammen mit den zugehörigen Dateien in deinem GIS. Erfolgreich umgewandelte Datensätze bleiben verfügbar, wenn ein anderer Datensatz ein abweichendes Quellkoordinatensystem benötigt. Reprojektion und ZIP-Erstellung laufen in deinem Browser.

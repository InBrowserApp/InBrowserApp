## So reprojizierst du GeoJSON-Dateien

Öffne eine oder mehrere .geojson- oder .json-Dateien. Lass das Feld „Quellkoordinatensystem“ leer, um das in der jeweiligen Datei angegebene Koordinatenreferenzsystem zu verwenden. Fehlt diese Angabe, gilt WGS 84. Wenn du das Quellkoordinatensystem kennst, kannst du es für alle Dateien eintragen. Gib ein Zielkoordinatensystem ein, wähle „Dateien reprojizieren“ und lade ein Ergebnis oder das ZIP herunter.

## Welche Koordinatensysteme kann ich verwenden?

Wähle einen gängigen EPSG-Code wie EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) oder den Code einer UTM-Zone in WGS 84. Du kannst auch eine unterstützte PROJ-Zeichenfolge oder WKT-Definition eingeben. Das Werkzeug transformiert die ersten beiden Koordinatenwerte. Höhen- und Messwerte bleiben erhalten. Bei geografischen Koordinaten steht der Längengrad vor dem Breitengrad. Bei projizierten Koordinaten steht der Ostwert vor dem Nordwert.

## Wann du als Ausgabe WGS 84 wählen solltest

Verwende EPSG:4326 für GeoJSON nach RFC 7946 mit Längen- und Breitengraden. Bei anderen Zielkoordinatensystemen enthält die GeoJSON-Datei eine CRS-Angabe für kompatible GIS-Anwendungen. Dateien, Koordinatentransformation und ZIP bleiben in deinem Browser.

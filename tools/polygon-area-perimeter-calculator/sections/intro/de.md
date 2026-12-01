## Fläche und Umfang aus Koordinaten berechnen

Öffne eine GeoJSON-Datei, füge den GeoJSON-Text ein oder gib pro Zeile ein Koordinatenpaar in Dezimalgrad ein. In einer Liste steht der Breitengrad zuerst, zum Beispiel `51.503, -0.127`. Bei GeoJSON lautet die Reihenfolge Längengrad, Breitengrad. Wähle **Berechnen**, um beide Messwerte anzuzeigen. Eine Koordinatenliste wird automatisch geschlossen, indem der letzte Punkt mit dem ersten verbunden wird.

## Wie Löcher und mehrere Polygone berücksichtigt werden

Die Kanten folgen den kürzesten geodätischen Verbindungen auf dem WGS-84-Ellipsoid. Höhenwerte bleiben unberücksichtigt. Verwende Ringe ohne Selbstüberschneidungen und platziere Löcher innerhalb des Außenrings. Der Außenring grenzt zwei Flächen voneinander ab. Als Fläche des Polygons zählt die kleinere davon abzüglich der Flächen aller Löcher. Zum Umfang gehören der Außenrand und die Ränder der Löcher. Bei mehreren Polygonen addiert das Werkzeug die Einzelwerte. Überlappende Bereiche zählen für jedes Polygon, zu dem sie gehören.

## Polygone auf der Karte prüfen und Einheiten wählen

Für eine ungefähre Vorschau verbindet die Karte die eingegebenen Stützpunkte. Das gilt auch für Umrisse, die den Antimeridian bei 180° Länge überschreiten. Die Berechnung verwendet die ursprünglichen Koordinaten. Wähle Quadratmeter, Quadratkilometer, Hektar oder Acres für die Fläche und Meter, Kilometer, Fuß oder Meilen für den Umfang. Dateien und Koordinaten bleiben in deinem Browser.

## Koordinaten aus Peilung und Entfernung finden

Um einen Wegpunkt aus einem Geocaching-Hinweis oder einer Feldnotiz zu projizieren, gib zuerst den Breitengrad und dann den Längengrad des Startpunkts ein. Verwende Dezimalgrad, zum Beispiel `51.5074, -0.1278`. Bei Dezimalkommas trenne die beiden Zahlen mit einem Semikolon. Wandle bei Bedarf zuerst [Grad, Minuten und Sekunden](../dms-coordinate-converter/) um.

Gib die Richtung im Uhrzeigersinn von geografisch Nord ein. Eine Peilung von 0° oder 360° zeigt nach Norden, 90° nach Osten, 180° nach Süden und 270° nach Westen. Ein magnetischer Kompasswert muss um die örtliche magnetische Deklination korrigiert werden. Wähle eine Entfernungseinheit und kopiere das Ziel oder verwende es als Start der nächsten Etappe. Die Koordinaten bleiben im Browser.

## So wird der Endpunkt berechnet

Die Berechnung folgt einer Geodäte auf dem WGS-84-Ellipsoid. Vom Start bei `0, 0` führen 111319,49 m nach Osten entlang des Äquators ungefähr zu `0, 1`. Beim Überqueren des 180°-Meridians wechselt der Längengrad zwischen Ost und West.

Die Endpeilung ist die Fahrtrichtung bei Ankunft. Sie kann von der Anfangspeilung abweichen, weil Meridiane zusammenlaufen. Straßen, Höhe und Gelände bleiben unberücksichtigt. Für die kürzeste Oberflächenentfernung und Anfangspeilung zwischen zwei bekannten Punkten nutze [Entfernung zwischen GPS-Koordinaten](../latitude-longitude-distance-calculator/).

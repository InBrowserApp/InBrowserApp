## Maidenhead-Feld finden

Gib zuerst den Breiten- und dann den Längengrad in Dezimalgrad ein. Beispiel: `41.7148, -72.727` ergibt bei sechs Zeichen `FN31pr`. Bei Dezimalkommas trenne die Koordinaten mit einem Semikolon: `41,7148; -72,727`. Grad, Minuten und Sekunden lassen sich mit dem [Koordinatenumrechner](../dms-coordinate-converter/) umrechnen.

Funkamateure verwenden Maidenhead- oder QTH-Locatoren, um ungefähre Standorte bei Funkverbindungen und in Wettbewerbslogs auszutauschen. Ein Locator beschreibt eine Fläche. `fn31PR` liefert deren Mittelpunkt bei etwa `41.7291667, -72.7083333`. Die ursprünglichen Stationskoordinaten lassen sich aus dem Code nicht zurückgewinnen.

## Wie genau ist ein Locator?

Jedes Paar codiert zuerst den Längen- und dann den Breitengrad. Weitere Paare verkleinern die Fläche und geben den Standort genauer an. Wähle die vom Funkpartner oder den Wettbewerbsregeln verlangte Genauigkeit.

- `FN` ist ein Großfeld von 20° Länge und 10° Breite.
- `FN31` ist ein Feld von 2° mal 1°.
- `FN31pr` ist ein Kleinfeld von 5 mal 2,5 Bogenminuten.
- `FN31pr21` ist ein erweitertes Feld von 30 mal 15 Bogensekunden.

Die Breite in Kilometern nimmt zu den Polen hin ab. Ein Punkt auf einer inneren Grenze gehört zur Zelle im Norden oder Osten. Für die äußeren Grenzen +90° und +180° gelten die letzte Zeile und Spalte.

## Entfernung und Peilung zwischen Feldern

Gib einen zweiten Locator ein, um die kürzeste Oberflächenentfernung auf dem WGS-84-Ellipsoid zu schätzen. Die Anfangspeilung läuft vom ersten Feldmittelpunkt aus im Uhrzeigersinn ab geografisch Nord. Beide Endpunkte sind Feldmittelpunkte, auch wenn Koordinaten eingegeben wurden. Eine andere Locatorlänge kann daher die Schätzung ändern.

Die Entfernung berücksichtigt keine Funkausbreitung. Für bekannte Stationspositionen verwende stattdessen die [Entfernung zwischen GPS-Koordinaten](../latitude-longitude-distance-calculator/). Alle Berechnungen erfolgen lokal, ohne deinen Standort anzufordern.

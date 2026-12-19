## Ein Dreieck berechnen

Gib drei Größen ein und lasse unbekannte Felder leer. Jede klein geschriebene Seite liegt dem gleich bezeichneten Großbuchstabenwinkel gegenüber. Seite `a` verbindet B und C und liegt Winkel A gegenüber. Verwende für alle Seiten dieselbe Einheit. Längen in Zentimetern ergeben einen Umfang in Zentimetern und eine Fläche in Quadratzentimetern.

- **SSS** gibt drei Seiten vor. Bei 3, 4 und 5 ist der größte Winkel 90°, der Umfang 12 und die Fläche 6.
- **SAS** gibt zwei Seiten und ihren eingeschlossenen Winkel vor. `b` und `c` treffen sich bei A. Der Kosinussatz ergibt `a² = b² + c² − 2bc cos A`.
- **ASA oder AAS** gibt zwei Winkel und eine Seite vor. Ziehe die Winkel von 180° ab und verwende dann den Sinussatz `a / sin A = b / sin B = c / sin C`.

## Warum kann SSA zwei Lösungen haben?

Bei zwei Seiten und dem einer Seite gegenüberliegenden Winkel kann der verbleibende Eckpunkt manchmal an zwei Stellen liegen. Probiere `a = 7`, `b = 10` und `A = 30°`. Die Höhe von C auf die Gerade durch A und B ist `10 × sin 30° = 5`. Seite a ist länger als diese Höhe, aber kürzer als b. Die beiden möglichen Längen von c sind ungefähr 13,56 und 3,76.

Halte b und A fest. Bei a = 5 entsteht ein rechtwinkliges Dreieck. Unter 5 bleibt eine Lücke und kein Dreieck schließt sich. Ist der bekannte Winkel stumpf, muss seine gegenüberliegende Seite die längste sein.

## Fläche und Umfang prüfen

Der Umfang ist `a + b + c`. Bei zwei Seiten und ihrem eingeschlossenen Winkel ist die Fläche `bc sin A / 2`. Ergebnisse werden unabhängig gerundet, sodass die angezeigten Winkel zusammen geringfügig über oder unter 180° liegen können.

Ist ein Winkel bereits als 90° bekannt, benötigt der [Rechner für rechtwinklige Dreiecke](/de/tools/right-triangle-calculator/) nur zwei weitere Angaben. Bei bekannter Grundseite und senkrechter Höhe nutze den [Flächenrechner](/de/tools/area-calculator/).

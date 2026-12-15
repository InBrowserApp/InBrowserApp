## So erstellst du eine CSS-Easingkurve

Wähle eine Vorlage oder ziehe die beiden Kontrollpunkte. Du kannst ihre Koordinaten auch direkt eingeben. Wähle **Abspielen**, um deine Kurve bei gleicher Dauer mit einer linearen Bewegung zu vergleichen. Kopiere den Wert in eine CSS-Transition oder verwende ihn als Wert von `animation-timing-function`.

Beispielsweise lässt `transition: transform 300ms cubic-bezier(0.42, 0, 0.58, 1);` eine Änderung von `transform` langsam beginnen, schneller werden und dann wieder abbremsen. Diese Kurve entspricht `ease-in-out`. Ändere `300ms`, um die Dauer anzupassen, ohne die Kurve zu ändern.

## So liest du das Diagramm

Die horizontale Achse zeigt die verstrichene Zeit als Anteil der Dauer. Die vertikale Achse zeigt den Fortschritt vom Anfangs- zum Endwert. Ein steilerer Abschnitt bedeutet eine schnellere Änderung. Das Diagramm beschreibt den zeitlichen Verlauf, nicht die Bahn eines Objekts auf dem Bildschirm.

Die Endpunkte bleiben bei `(0, 0)` und `(1, 1)`. Die vier Zahlen in `cubic-bezier(x1, y1, x2, y2)` beschreiben die beiden dazwischenliegenden Kontrollpunkte. CSS verlangt, dass beide X-Koordinaten zwischen 0 und 1 liegen. Y darf außerhalb dieses Bereichs liegen. Probiere `cubic-bezier(0.34, 1.56, 0.64, 1)` aus: Das Objekt bewegt sich über sein Ziel hinaus und kehrt zurück. Eigenschaften mit begrenztem Wertebereich wie die Deckkraft können diesen Effekt verbergen.

## Welche Vorlage soll ich verwenden?

Probiere `ease-out` für ein Element, das schnell erscheint und langsam zum Stillstand kommt. Nutze `ease-in` für ein beschleunigtes Verschwinden. Wähle `linear` für eine konstante Geschwindigkeit. Berücksichtige bei Animationen die Einstellung `prefers-reduced-motion` der Nutzer. Für einen Hover-Effekt auf einer Karte kannst du die beiden Schattenzustände mit dem [CSS-Box-Shadow-Generator](/de/tools/css-box-shadow-generator/) gestalten.

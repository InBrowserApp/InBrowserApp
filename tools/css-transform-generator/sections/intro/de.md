## So erzeugst du eine CSS-Transformation

Bewege einen Regler oder nutze die Pfeiltasten für kleine Änderungen. Wähle einen Drehpunkt im Neun-Punkte-Raster und kopiere die Deklarationen in eine CSS-Regel. Die Vorschau verkleinert sich bei Bedarf, damit ursprüngliche und transformierte Box sichtbar bleiben. Dieser Zoom ist unabhängig von der Skalierung in deinem CSS.

Diese Deklarationen verschieben beispielsweise eine Karte um 24 Pixel nach rechts und drehen sie um 15 Grad um ihre linke obere Ecke.

```css
transform: translate(24px, 0px) rotate(15deg);
transform-origin: 0% 0%;
```

## Warum ist die Reihenfolge der Transformationen wichtig?

Der Generator schreibt Funktionen in fester Reihenfolge und lässt wirkungslose Funktionen weg. Um einen Punkt auf dem Element zu verfolgen, beginne rechts mit `scale()`, `skewY()`, `skewX()`, `rotate()` und dann `translate()`. Die Verschiebung zuletzt in dieser Berechnung auszuführen, hält horizontale und vertikale Bewegung an den Seitenachsen ausgerichtet. Das Vertauschen von Drehung und Verschiebung kann die Endposition ändern.

## Wie funktioniert der Transformationsursprung?

Der Standardwert von `transform-origin` ist `50% 50%` für eine HTML-Box. Der erste Prozentwert misst von der linken Kante, der zweite von oben. Wähle eine Ecke, um das Element wie eine Platte an einem Scharnier zu drehen. Eine Änderung des Ursprungs hat bei reiner Verschiebung keine sichtbare Wirkung.

Eine Transformation ändert die Darstellung des Elements. Umliegende Elemente verwenden weiterhin seinen ursprünglichen Platz im Layout. Für einen sanften Übergang zwischen zwei Zuständen nutze den [CSS-Bézierkurven-Generator](/de/tools/css-cubic-bezier-generator/).

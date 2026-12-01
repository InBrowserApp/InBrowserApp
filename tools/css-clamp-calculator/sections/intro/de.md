## Eine fluide CSS-Größe berechnen

Geben Sie zwei Viewport-Breiten und die gewünschte Größe für jede Breite ein. Stellen Sie beispielsweise eine Überschrift bei einem Viewport von `320px` auf `16px` und bei `1280px` auf `32px` ein. Kopieren Sie den erzeugten `clamp()`-Ausdruck in eine Eigenschaft mit Längenwert, etwa `font-size`, `padding` oder `gap`.

## So funktioniert der clamp()-Ausdruck

CSS erwartet einen Mindestwert, einen bevorzugten Wert und einen Höchstwert. Der bevorzugte Wert kombiniert einen festen Anteil mit einem `vw`-Anteil, um zwischen den beiden Vorgaben zu interpolieren. Außerhalb dieses Bereichs bleibt die Größe auf dem Wert am nächstgelegenen Endpunkt. Damit die Größe mit zunehmender Viewport-Breite abnimmt, geben Sie am Ende eine kleinere Größe ein. In den CSS-Argumenten steht der kleinere Größenwert weiterhin an erster Stelle.

## px oder rem wählen

Mit `px` werden beide Grenzen in Pixeln ausgegeben. Wählen Sie `rem`, wenn sich die Grenzen nach der Schriftgröße des Wurzelelements richten sollen. Geben Sie dazu die Root-Schriftgröße ein, die Ihre Website verwendet. Bei einer Root-Schriftgröße von `16px` entsprechen `24px` genau `1.5rem`. Wenn sich die Root-Schriftgröße der Seite ändert, können sich auch die wirksamen Werte und Viewport-Grenzen des rem-Ausdrucks verschieben.

## Das Ergebnis bei mehreren Breiten prüfen

Bewegen Sie den Schieberegler oder geben Sie eine Breite ein, um die berechnete Größe in Pixeln zu prüfen. Vergleichen Sie Start, Ende und eine Breite dazwischen. Die Vorschau verwendet die gewählte Root-Schriftgröße. Testen Sie Schriftgrößen auf Ihrer Seite bei verschiedenen Breiten und Zoomstufen.

## Eine CSS-Animation mit zwei Keyframes erstellen

Wähle eine Vorlage und bearbeite Start und Ende getrennt. Soll eine Karte von unten ins Bild gleiten, beginne mit einem vertikalen Versatz von 40 px und 0 % Deckkraft. Stelle für das Ende 0 px und 100 % Deckkraft ein. Positive Werte verschieben das Element nach rechts oder unten. Bei einer Skalierung von 100 % behält es seine ursprüngliche Größe.

Lege Dauer und Timing-Funktion fest und spiele die Vorschau ab. Pausiere die Animation, um die Bewegung genauer zu betrachten, oder starte sie neu. Sobald du einen Wert änderst, stoppt die Wiedergabe und du siehst den ausgewählten Keyframe. Mit „Vorlage zurücksetzen“ stellst du die Ausgangswerte der gewählten Vorlage wieder her.

## Die Animation auf ein Element anwenden

Kopiere das CSS in dein Stylesheet und gib einem Element die Klasse `animated`, zum Beispiel `<div class="animated">Hello</div>`. Die Regel `@keyframes` definiert die beiden Zustände. Die Kurzschreibweise `animation` weist der Klasse die Animation zu. Wenn du mehrere generierte Animationen auf einer Seite verwendest, gib jeder Klasse und jeder Keyframe-Regel einen eigenen Namen und passe den Verweis in der Kurzschreibweise an.

Solange die Animation wirkt, überschreibt sie die bisherige Transformation und Deckkraft. Nutzt das Element bereits eine Transformation für das Layout, animiere ein umschließendes Element. Das Beispiel geht von einer Schreibrichtung von links nach rechts aus. Bei einer Schreibrichtung von rechts nach links kann sich die Drehrichtung in CSS umkehren.

## Timing, Wiederholung und reduzierte Bewegung

Verwende `ease-out` für das Einblenden oder `linear` für eine gleichmäßige Drehung. Nach einem einzelnen Durchlauf bleibt der letzte Keyframe sichtbar. In der Endlosschleife springt die Animation nach jedem Durchlauf zum Anfang zurück. Bei „Hin und her“ wechselt die Richtung nach jedem Durchlauf. Hin- und Rückweg zusammen dauern also doppelt so lange wie eingestellt.

Die Vorschau startet nur, wenn du sie abspielst. Die kopierte Klasse startet die Animation automatisch nur dann, wenn `prefers-reduced-motion: no-preference` zutrifft. Achte darauf, dass das Element auch ohne Animation nutzbar bleibt und sich dauerhafte Bewegungen auf deiner Seite pausieren lassen.

Mit dem [CSS-Transform-Generator](/de/tools/css-transform-generator/) kannst du den Ursprung einer Transformation verändern. Mit dem [CSS-Bézierkurven-Generator](/de/tools/css-cubic-bezier-generator/) erstellst du eine eigene Timing-Funktion für dein Stylesheet.

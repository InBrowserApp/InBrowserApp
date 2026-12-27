## Einen SVG-Pfad messen

Kopiere den Text im `d`-Attribut eines einzelnen `<path>`-Elements. Füge ihn ohne umgebende Anführungszeichen ein. Der Browser schätzt die Gesamtlänge mit `getTotalLength()` in lokalen SVG-Benutzereinheiten. Die Vorschau wird passend skaliert, ohne Messwerte zu ändern. Der Begrenzungsrahmen zeigt die geometrische Ausdehnung vor Strichbreite, Markern und Transformationen.

Probiere `M0 0 H3 V4 Z`. Die ersten Seiten messen 3 und 4 Einheiten. Der Schließbefehl `Z` ergänzt eine Diagonale von 5 Einheiten und ergibt Umfang 12. Ohne `Z` sinkt die Länge auf 7.

## Einen Punkt auf einer Kurve finden

Bewege den Schieberegler für eine Markierung bei einem Prozentsatz der Gesamtstrecke. Bei 50 % des geschlossenen Dreiecks liegt sie 6 Einheiten vom Start bei `(3, 3)`. Bei einer Bézierkurve kann die halbe Strecke vom Punkt mit Parameter 0,5 abweichen. Der Browser verwendet `getPointAtLength()`. Ein neuer Bewegungsbefehl beginnt einen separaten Teilpfad. Die Lücke hat keine Länge, sodass die Markierung springen kann.

## Die Länge für eine Strichanimation verwenden

Setze bei einem durchgehenden Pfad `stroke-dasharray` und `stroke-dashoffset` auf die kopierte Länge und animiere den Offset mit [CSS-Keyframes](/de/tools/css-animation-generator/) auf null. Verwende einheitenlose Werte. Wenn das Element `pathLength` setzt, verwende dessen Skala für die Strichwerte. Jeder Teilpfad beginnt das Strichmuster neu.

Derselbe Pfad kann je nach viewBox, CSS-Größe und Transformationen größer oder kleiner erscheinen. Eine Benutzereinheit muss keinem Bildschirmpixel entsprechen. Prüfe das gesamte Bild im [SVG-Betrachter](/de/tools/svg-viewer/). Kurven und Bögen können je nach Browser leicht unterschiedliche Schätzungen ergeben.

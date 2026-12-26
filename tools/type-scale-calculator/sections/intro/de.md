## Eine typografische Skala für die Website erstellen

Wähle die Schriftgröße des Fließtexts als Basis. Mit dem Faktor 1,125 unterscheiden sich Beschriftungen und Absätze nur wenig. Für mehr Kontrast zwischen Überschriften eignet sich 1,25. Lege die Anzahl der Stufen oberhalb und unterhalb der Basis fest. Vergleiche eine echte Überschrift in allen Größen mit den Schriften, die dein Browser anbietet.

## Wie der Faktor die Größen bestimmt

Pro Stufe nach oben multiplizierst du die Größe mit dem Faktor, nach unten teilst du durch ihn. Die Formel lautet `size = base × ratio^step`. Bei 16 px Basisgröße und Faktor 1,25 folgen 20 px und 25 px. Eine Stufe darunter sind es 12,8 px. Prüfe gerade die kleinen Größen beim vorgesehenen Zoom auf Lesbarkeit.

## CSS-Variablen einsetzen

Die Schriftgröße des Wurzelelements html kann von der Basisgröße des Fließtexts abweichen. Bei 16 px am Wurzelelement entsprechen 20 px genau `1.25rem`, bei 20 px dagegen `1rem`. Einzelwerte vergleichst du mit dem [Umrechner für PX, REM und EM](../px-rem-em-converter/).

Kopiere den erzeugten Block `:root` ins Stylesheet. Verwende `font-size: var(--step-0);` für Fließtext und `font-size: var(--step-2);` für Überschriften, falls die zweite Stufe vorhanden ist. Negative Stufen heißen etwa `--step--1`. Die Variablen ändern die Schriftgröße am Wurzelelement nicht. Soll eine Überschrift mit der Breite des sichtbaren Bereichs wachsen, kannst du mit dem [Rechner für CSS clamp()](../css-clamp-calculator/) zwischen zwei Größen interpolieren.

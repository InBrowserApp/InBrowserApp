## So erstellst du einen wiederholten CSS-Hintergrund

Wähle ein Muster und passe den Abstand an. Bei Punkten kannst du den Durchmesser ändern, bei Rastern und Streifen die Linienbreite. Wähle Farben über die Farbfelder oder füge Hex-Farben ein. Kopiere das CSS und setze die Deklaration in eine Regel wie `.card { … }`.

Wähle zum Beispiel Raster, einen Abstand von 24 px und eine Linienbreite von 1 px. Das Ergebnis ähnelt kariertem Papier mit einer Linie alle 24 CSS-Pixel in beide Richtungen. Bei 48 px Abstand bleiben die Linien genauso dünn.

## Wie wiederholen sich die Muster?

Ein radialer Verlauf erzeugt einen Punkt. Versetzte Punkte verwenden zwei gegeneinander verschobene Ebenen. Zwei senkrecht zueinander stehende lineare Verläufe bilden ein Raster. Streifen wiederholen sich entlang der Verlaufsachse; der Winkel ändert daher auch ihre Richtung. Ein Schachbrett verwendet einen konischen Verlauf mit vier Quadranten. Für 16 px große Quadrate ist eine Kachel von 32 × 32 px nötig, damit sich beide Farben wiederholen.

Der Browser zeichnet die Muster, ohne ein Bild herunterzuladen. Die Kurzschreibweise `background` ersetzt frühere Hintergrundeinstellungen desselben Elements. Für einen stufenlosen Farbübergang nutze den [CSS-Verlaufsgenerator](../css-gradient-generator/).

## Kann ich das Muster über ein Foto legen?

Wähle einen transparenten Hintergrund, damit die Zwischenräume durchsichtig bleiben. Die Vorschau zeigt das Muster auf hellen und dunklen Flächen. Nur das Muster wird ins CSS übernommen. Um ein vorhandenes Foto beizubehalten, lege das Muster auf ein separates Element darüber.

Mit der [Farbauswahl](../color-picker/) kannst du eine Markenfarbe abstimmen. Prüfe bei Text auf einem Muster den [Kontrast](../color-contrast-checker/) zu beiden Farben. Eine einfarbige Fläche hinter dem Text kann helfen, wenn eine Farbe der Textfarbe zu ähnlich ist.

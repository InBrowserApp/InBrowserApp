## So wendest du CSS-Filter auf ein Bild an

Passe die Regler am Beispiel an oder wähle ein einzelnes PNG-, JPEG- oder WebP-Bild von deinem Gerät. Das Bild bleibt im Browser. Wechsle zum Original, um den Effekt zu vergleichen, und kopiere dann die Deklaration in eine CSS-Regel für dein Bild. Die Originaldatei bleibt unverändert.

Für ein kräftigeres Produktvorschaubild probiere `filter: contrast(110%) saturate(125%);`. Um ein Bild bis zum Darüberfahren mit der Maus monochrom anzuzeigen, verwende `filter: grayscale(100%);` für das Bild und `filter: none;` beim Hover. Halte wichtige Informationen auf Touchscreens ohne Hover sichtbar.

## Warum die Filterreihenfolge wichtig ist

Der Browser wendet Funktionen von links nach rechts an. Beispielsweise ergibt `grayscale(100%) sepia(100%)` einen warmen Braunton. In umgekehrter Reihenfolge entsteht ein Graustufenbild. Der Generator verwendet die Reihenfolge der Regler und lässt neutrale Einstellungen weg. Zurücksetzen ergibt `filter: none;`.

Helligkeit, Kontrast und Sättigung bleiben bei 100 % unverändert. Höhere Werte verstärken den Effekt. Die Farbtondrehung verschiebt Farben um einen Winkel, während Unschärfe CSS-Pixel verwendet. Unscharfe Ränder können über das Bild hinausragen. Die Vorschau schneidet sie am Rahmen ab.

## Was beeinflusst ein CSS-Filter?

Ein Filter auf einem Container wirkt auch auf dessen Text und Kindelemente. Wähle das Bild selbst als Ziel, damit Bildunterschriften scharf bleiben. Um den Bereich hinter einem durchscheinenden Panel weichzuzeichnen, verwende `backdrop-filter` auf dem Panel. CSS-Effekte sind umkehrbar, daher darf Unschärfe nicht zum Verbergen privater Informationen dienen.

Um angepasste Pixel als PNG zu speichern, nutze [Bildhelligkeit und Kontrast anpassen](/de/tools/image-brightness-contrast/). Um den sichtbaren Umriss zu ändern, probiere den [CSS-Clip-Path-Generator](/de/tools/css-clip-path-generator/).

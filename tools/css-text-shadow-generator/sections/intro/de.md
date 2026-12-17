## Text mit Schatten versehen

Wähle einen weichen Schatten, ein Leuchten oder einen Stapeleffekt. Gib eine Überschrift ein und passe Text- und Hintergrundfarbe an deine Seite an. Die Vorschau verwendet diese Farben; **CSS kopieren** kopiert nur die `text-shadow`-Deklaration. Füge sie in die CSS-Regel deiner Überschrift ein.

`text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` setzt einen schwarzen Schatten 3 Pixel unter die Buchstaben, mit 6 Pixel Unschärferadius und 30 % Deckkraft. Der erste Versatz verschiebt nach rechts, der zweite nach unten. Negative Werte verschieben nach links oder oben. Null Unschärfe ergibt eine scharfe Kante.

## Schatten für Leuchten oder feste Kanten kombinieren

Füge bis zu vier Ebenen hinzu und wähle eine zum Bearbeiten aus. Der erste Schatten der kommaseparierten Liste liegt vor den anderen, hinter dem Text. Verschiebe eine Ebene nach vorne, um sie in der Zeichenreihenfolge näher an die Buchstaben zu bringen.

Setze für ein Leuchten beide Versätze auf null und kombiniere einen schmalen hellen mit einem breiteren weichen Schatten. Für einen Stapeleffekt verwende keine Unschärfe und erhöhe beide Versätze jeder weiteren Ebene. Prüfe die Lesbarkeit in der vorgesehenen Größe.

## Textschatten oder Box-Schatten?

`text-shadow` folgt den Buchstaben und bietet weder Ausbreitungsradius noch eine Inset-Option. Für den rechteckigen Bereich hinter dem Text verwende den [CSS-Box-Schatten-Generator](/de/tools/css-box-shadow-generator/).

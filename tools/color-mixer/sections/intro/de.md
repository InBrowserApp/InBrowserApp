## Zwei Farben online mischen

Wähle zwei Farben aus oder füge ihre HEX-Codes ein. Mit `#09F` und `0099FF` erhältst du dasselbe Blau. Stelle mit dem Schieberegler den Anteil der zweiten Farbe ein oder wähle ein Farbfeld mit einem voreingestellten Mischverhältnis. Bei 0 % siehst du die erste Farbe, bei 100 % die zweite.

Für einen helleren Schaltflächenhintergrund kannst du deiner Markenfarbe Weiß beimischen. Mit Schwarz erhältst du einen dunkleren Ton. Prüfe vor dem Einsatz den Kontrast zur Textfarbe.

## Warum das Mischverfahren den Farbton beeinflusst

**sRGB** berechnet für die kodierten Rot-, Grün- und Blauwerte jeweils den gewichteten Mittelwert. Zu gleichen Teilen gemischt ergeben `#FF0000` und `#0000FF` nach dem Runden `#800080`. So findest du die Mitte zwischen zwei RGB-Codes.

**Lineares sRGB** rechnet die Kanalwerte vor dem Mischen in Lichtintensitäten um und wandelt das Ergebnis wieder zurück. Schwarz und Weiß zu gleichen Teilen ergeben in linearem sRGB `#BCBCBC`, in sRGB dagegen `#808080`. Je stärker sich die Ausgangsfarben unterscheiden, desto deutlicher fällt der Unterschied auf.

## Welchen Wert soll ich kopieren?

HEX und RGB beschreiben dieselbe deckende Farbe mit gerundeten Werten von 8 Bit je Kanal. Kopiere den CSS-Ausdruck, wenn du das Verfahren oder die Anteile später ändern möchtest. So mischt `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` drei Teile Rot mit einem Teil Blau. CSS kann Nachkommastellen in den Kanalwerten bis zur Darstellung beibehalten.

Der Farbmischer berechnet deckende Bildschirmfarben. Bei Malfarben beeinflussen Pigmente und Beleuchtung das Ergebnis. Auf Papier kann das gleiche Mischverhältnis daher anders aussehen.

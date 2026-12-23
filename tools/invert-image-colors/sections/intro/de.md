## Bildfarben invertieren

Wähle ein PNG-, JPEG- oder WebP-Einzelbild, lege es hier ab oder füge es aus der Zwischenablage ein. Vergleiche das Original mit dem Negativ und lade das invertierte PNG in den ursprünglichen Pixelmaßen herunter. Die Verarbeitung bleibt im Browser.

Damit kannst du einen dunklen Screenshot für den Druck aufhellen, Schwarz-Weiß-Strichzeichnungen umkehren oder ein gescanntes Schwarz-Weiß-Negativ ansehen. Jede Farbe ändert sich. Für nur eine Farbe nutze den [Bildfarben-Ersetzer](/de/tools/image-color-replacer/).

## Was passiert mit jedem Pixel?

Für jeden roten, grünen und blauen Kanal wird der 8-Bit-Wert von 255 abgezogen. Schwarz wird weiß, Rot wird Cyan und `RGB(32, 100, 220)` wird zu `RGB(223, 155, 35)`. Die Ausrichtung des Bildes bleibt gleich.

Die Deckkraft bleibt erhalten. Vollständig transparente Bereiche bleiben unsichtbar. Farbkonvertierung und Rundung des Browsers an halbtransparenten Kanten können RGB-Werte leicht verändern. Das PNG enthält die gerenderten Pixel. Ursprüngliche Kamerametadaten werden nicht kopiert.

## Kann ich ein Filmnegativ in ein Positiv umwandeln?

Das Invertieren eines monochromen Scans ergibt ein Positiv. Farbfilm hat oft eine orange Maske, die einfaches Invertieren nicht korrigiert. Bei einem monochromen Scan mit verblasstem Schwarz passe nach dem Invertieren [Helligkeit und Kontrast](/de/tools/image-brightness-contrast/) an.

Verwende Dateien bis 64 MiB und 16 Megapixel mit höchstens 8192 Pixeln pro Seite. Für größere Dateien [ändere zuerst die Bildgröße](/de/tools/image-resizer/).

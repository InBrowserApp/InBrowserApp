## Ein Foto in mehrere Bilder aufteilen

Wähle ein nicht animiertes Bild im Format PNG, JPEG oder WebP aus, ziehe es auf die Seite oder füge einen Screenshot ein. Sobald du die Anzahl der Zeilen oder Spalten änderst, aktualisiert sich die Vorschau. Du kannst bis zu 10 Zeilen und 10 Spalten einstellen.

- **Panorama oder Karussell.** Eine Zeile und drei Spalten teilen ein Foto mit 3.240 × 1.080 px in drei Quadrate mit je 1.080 px Seitenlänge.
- **Langer Screenshot.** Mit einer Spalte und zwei Zeilen trennst du die obere von der unteren Hälfte.
- **Fotoraster.** Drei Zeilen und drei Spalten ergeben neun Bilder.

Wähle einen Teil aus, um die genauen Pixelmaße zu sehen und ihn als PNG herunterzuladen. Die ZIP-Datei enthält alle Teile. Die Nummerierung beginnt oben links und läuft in jeder Zeile von links nach rechts. Nummern und Linien erscheinen nur in der Vorschau.

## Was passiert, wenn die Bildmaße nicht zum Raster passen?

Die ursprüngliche Auflösung bleibt erhalten. Jeder Schnitt verläuft zwischen zwei Pixeln. Dadurch können benachbarte Teile um ein Pixel voneinander abweichen. Ein 1.000 px breites Foto ergibt bei drei Spalten Breiten von 333, 334 und 333 px. Alle Randpixel bleiben erhalten und gehören jeweils nur zu einem Teil.

Für gleich große Teile kannst du zuerst das [Bild zuschneiden](/tools/image-cropper/). Wähle eine Breite, die durch die Spaltenzahl teilbar ist, und eine Höhe, die durch die Zeilenzahl teilbar ist. Für Spielgrafiken mit Abständen oder Rändern eignet sich das Werkzeug [Sprite-Sheet erstellen und aufteilen](/tools/sprite-sheet-tool/).

## Bildqualität und Datenschutz

Dein Bild bleibt im Browser. PNG erhält die Transparenz und vermeidet eine erneute JPEG-Komprimierung. Die Dateien können größer als das ursprüngliche JPEG sein. Das Ausgangsbild darf höchstens 50 MiB und 40 Megapixel haben. Sehr große Teile können die maximale Zeichenfläche deines Browsers überschreiten. Um aus mehreren Bildern ein einziges zu machen, nutze [Bilder zusammenfügen](/tools/image-combiner/).

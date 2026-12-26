## Wie funktioniert die Tontrennung bei Fotos?

Wähle ein PNG-, JPEG- oder WebP-Bild oder probiere das Beispiel aus. Für ein Plakat oder eine Malvorlage eignen sich **4 Stufen pro Kanal** als Ausgangspunkt. Probiere 2 für markante Formen oder 8 für feinere Gesichtszüge. Vergleiche das Ergebnis vor dem Speichern in Originalgröße mit dem Ausgangsbild.

## Wie viele Farben entstehen?

Rot, Grün und Blau werden unabhängig voneinander auf die nächste Stufe gerundet. Bei 4 Stufen sind die Werte 0, 85, 170 und 255 möglich. Beispiel für ein Pixel in RGB: `(60, 150, 220)` → `(85, 170, 255)`. Das ergibt **bis zu 64 RGB-Kombinationen**. Wie viele tatsächlich vorkommen, hängt vom Foto ab.

Auch bei 2 Stufen sind noch 8 Farben möglich. Für ein Punktraster eignet sich [Schwarz-Weiß-Dithering](../image-dithering/). Für bearbeitbare Pfade kannst du das Ergebnis [vektorisieren](../image-vectorizer/).

Das PNG behält die Pixelmaße und die Transparenz des Originals. Auf einem anderen Hintergrund können halbtransparente Ränder anders wirken.

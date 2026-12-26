## Wie funktioniert die Tontrennung bei Fotos?

Wähle ein PNG-, JPEG- oder WebP-Bild oder probiere das Beispiel aus. Für ein Plakat oder eine Malvorlage eignen sich **4 Stufen pro Kanal** als Ausgangspunkt. Probiere 2 für markante Formen oder 8 für feinere Gesichtszüge. Vergleiche das Ergebnis vor dem Speichern in Originalgröße mit dem Ausgangsbild.

## Wie viele Farben entstehen?

Rot, Grün und Blau werden unabhängig voneinander auf die nächste Stufe gerundet. Bei 4 Stufen sind die Werte 0, 85, 170 und 255 möglich. Beispiel für ein Pixel in RGB: `(60, 150, 220)` → `(85, 170, 255)`. Bei vollständig deckenden Pixeln sind mit 4 Stufen pro Kanal **bis zu 64 RGB-Farben** möglich, mit 2 Stufen bis zu 8.

Für ein Punktraster eignet sich [Schwarz-Weiß-Dithering](../image-dithering/). Für bearbeitbare Pfade kannst du das Ergebnis [vektorisieren](../image-vectorizer/).

Das PNG behält die Pixelmaße und die Transparenz des Originals. Bei halbtransparenten Pixeln kann der Browser die RGB-Werte beim Speichern leicht runden. Der Alphawert bleibt unverändert.

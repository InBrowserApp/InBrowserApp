## So entsteht ein Halbtonraster

Öffne ein Standbild im Format PNG, JPEG oder WebP oder probiere das Foto von Apollo 11 aus. **12 px** Abstand und Schwarz auf Weiß wirken wie Zeitungsdruck. Für ein Comicplakat passt Dunkelblau auf Hellgelb. Ein kräftiger Kontrast macht das Motiv gut erkennbar.

Wähle vor dem Download **Tatsächliche Größe**. Beim Skalieren können Punkte grau wirken oder wellige Streifen entstehen (Moiré). Das PNG behält die ursprünglichen Pixelmaße. Bei der mittleren Farbdeckung einer Zelle zählen transparente Pixel mit null. Der Rasterpunkt in derselben Zelle kann sie dennoch überdecken.

## Was bewirkt der Punktabstand?

Bei 1.200 px Breite passen mit 12 px Abstand 100 Punkte in eine Reihe, mit 24 px nur 50. Kleine Abstände erhalten Details in Gesichtern und Schrift, große machen das Raster auch aus der Ferne sichtbar. Bei festen Vorgaben zuerst die [Bildgröße ändern](../image-resizer/).

Die mittlere Helligkeit jeder Rasterzelle bestimmt, wie weit sich die Farbe von der Mitte aus ausbreitet. Helle Zellen zeigen mehr Papier, bei mittlerem Grau ist etwa die Hälfte bedruckt. In tiefen Schatten können sich Punkte berühren. An ihren Rändern sind Mischfarben möglich.

## Raster oder Dithering?

Die Rasterpunkte haben feste Positionen und unterschiedliche Größen. Beim [Schwarz-Weiß-Dithering](../image-dithering/) erzeugen verteilte schwarze und weiße Pixel Graustufen für monochrome Displays. Für weiche Übergänge ohne Punkte eignet sich der [Duotone-Bildgenerator](../duotone-image-generator/).

Das Ergebnis ist ein deckendes PNG für Grafikprojekte. Es entstehen keine CMYK-Druckplatten, und die Rasterweite einer Druckmaschine wird nicht festgelegt.

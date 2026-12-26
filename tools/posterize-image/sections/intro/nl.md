## Hoe geef je een foto posterkleuren?

Kies een PNG-, JPEG- of WebP-afbeelding of probeer het voorbeeld. Begin voor een poster of schildervoorbeeld met **4 niveaus per kanaal**. Kies 2 voor uitgesproken vormen of 8 voor meer detail in gezichten. Vergelijk het resultaat op ware grootte met het origineel voordat je het downloadt.

## Hoeveel kleuren krijg je?

Rood, groen en blauw worden afzonderlijk afgerond naar het dichtstbijzijnde niveau. Bij 4 niveaus zijn de waarden 0, 85, 170 en 255 mogelijk. Voorbeeld van een RGB-pixel: `(60, 150, 220)` → `(85, 170, 255)`. Bij volledig dekkende pixels geven 4 niveaus per kanaal **maximaal 64 RGB-kleuren** en 2 niveaus maximaal 8.

Gebruik [zwart-witdithering](../image-dithering/) voor een patroon van stippen. Voor bewerkbare paden kun je het resultaat [vectoriseren](../image-vectorizer/).

De PNG behoudt de oorspronkelijke pixelafmetingen en transparantie. Bij halfdoorzichtige pixels kunnen de RGB-waarden door afronding in de browser iets veranderen. De alfawaarde blijft gelijk.

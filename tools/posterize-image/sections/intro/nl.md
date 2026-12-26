## Hoe geef je een foto posterkleuren?

Kies een PNG-, JPEG- of WebP-afbeelding of probeer het voorbeeld. Begin voor een poster of schildervoorbeeld met **4 niveaus per kanaal**. Kies 2 voor uitgesproken vormen of 8 voor meer detail in gezichten. Vergelijk het resultaat op ware grootte met het origineel voordat je het downloadt.

## Hoeveel kleuren krijg je?

Rood, groen en blauw worden afzonderlijk afgerond naar het dichtstbijzijnde niveau. Bij 4 niveaus zijn de waarden 0, 85, 170 en 255 mogelijk. Voorbeeld van een RGB-pixel: `(60, 150, 220)` → `(85, 170, 255)`. Dat levert **maximaal 64 RGB-combinaties** op. Het werkelijke aantal hangt af van de foto.

Ook bij 2 niveaus zijn er nog 8 kleuren mogelijk. Gebruik [zwart-witdithering](../image-dithering/) voor een patroon van stippen. Voor bewerkbare paden kun je het resultaat [vectoriseren](../image-vectorizer/).

De PNG behoudt de oorspronkelijke pixelafmetingen en transparantie. Halfdoorzichtige randen kunnen er op een andere achtergrond anders uitzien.

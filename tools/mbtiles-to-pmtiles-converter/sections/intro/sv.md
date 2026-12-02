## Konvertera ett MBTiles-arkiv till PMTiles v3

Öppna en `.mbtiles`-fil. Granska plattformat, antal plattor, zoomintervall och filstorlek innan du laddar ned det nya `.pmtiles`-arkivet. Prova den medföljande hamnkartan för att se hur konverteringen fungerar. Arkivet bearbetas på din enhet.

## Behåll de befintliga kartplattorna

Konverteraren ändrar hur plattorna lagras i arkivet. Kartans innehåll och täckning bevaras. Verktyget stöder MVT-vektorplattor och rasterplattor i PNG, JPEG, WebP eller AVIF. Källangivelser, information om vektorlager och andra kartmetadata följer med. Använd ett arkiv med ett enda plattformat och zoomnivåer från 0 till 26. Arkivet får vara högst 128 MiB och innehålla högst 100 000 plattor.

## Använd PMTiles-filen på webben

PMTiles lagrar plattindexet och kartdata i en enda fil. Kartprogram som MapLibre kan hämta just de byte som behövs för de synliga plattorna från en server som stöder HTTP-intervallbegäranden. Öppna resultatet i PMTiles-visaren för att granska arkivet innan du publicerar det.

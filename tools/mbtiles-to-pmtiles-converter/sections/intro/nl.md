## Een MBTiles-archief converteren naar PMTiles v3

Open een `.mbtiles`-bestand. Bekijk het tegelformaat, het aantal tegels, het zoombereik en de bestandsgrootte voordat je het nieuwe `.pmtiles`-archief downloadt. Probeer de meegeleverde havenkaart om te zien hoe de conversie werkt. Het archief wordt op je apparaat verwerkt.

## Bestaande kaarttegels behouden

De converter slaat de tegels op een andere manier op. De kaartinhoud en het dekkingsgebied blijven behouden. De converter ondersteunt MVT-vectortegels en rastertegels in PNG, JPEG, WebP of AVIF. Hij neemt de bronvermelding, informatie over vectorlagen en andere kaartmetadata over. Gebruik een archief met één tegelformaat en zoomniveaus van 0 tot en met 26. Het archief mag maximaal 128 MiB groot zijn en hoogstens 100.000 tegels bevatten.

## Het PMTiles-bestand op het web gebruiken

PMTiles bewaart de tegelindex en kaartgegevens in één bestand. Kaartsoftware zoals MapLibre kan bij een host die HTTP-bereikverzoeken ondersteunt alleen de bytes van de zichtbare tegels opvragen. Open het resultaat in de PMTiles-viewer om het archief te controleren voordat je het publiceert.

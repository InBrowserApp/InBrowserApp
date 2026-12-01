## Öppna en MBTiles-fil

Välj en `.mbtiles`-fil eller släpp den i visaren. Visaren öppnar SQLite-arkivet i webbläsaren. Kartan utgår från den sparade mittpunkten eller anpassar vyn till plattornas täckningsområde. Panorera och zooma för att utforska kartplattorna. Välj **Visa hela täckningsområdet** för att återgå till datamängden. Prova exemplet för att se vektorlager innan du öppnar din egen fil.

## Rasterbilder och vektorplattor

Rasterarkiv innehåller färdiga bilder, till exempel plattor i PNG-, JPEG-, WebP- eller AVIF-format. Vektorarkiv innehåller Mapbox Vector Tiles (MVT, ofta märkta PBF). Visaren använder en enkel stil för förhandsvisningen. Färger och karttexter kan därför skilja sig från originalkartan. Visa eller dölj vektorlager för att isolera enskilda objekt och välj ett objekt för att läsa dess attribut.

## Kontrollera zoomnivåer och täckning

Arkivdetaljerna visar plattformatet, tillgängliga zoomnivåer och geografisk utbredning. Ett tomt område kan betyda att arkivet saknar kartplattor där. Visa hela täckningsområdet och zooma inom de tillgängliga nivåerna för att hitta plattorna. Täckningen och zoomnivåerna gäller för hela arkivet. Enskilda områden kan ha färre zoomnivåer.

## Öppna en karta utan uppladdning

Din MBTiles-fil stannar i webbläsaren. Visaren läser in SQLite-databasen i bakgrunden. För mycket stora filer kan det tillgängliga minnet i webbläsaren sätta en gräns. Förhandsvisningen använder kartplattorna i arkivet och hämtar ingen extern baskarta.

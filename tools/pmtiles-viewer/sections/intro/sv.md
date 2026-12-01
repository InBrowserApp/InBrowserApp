## Öppna en PMTiles-fil

Välj en lokal `.pmtiles`-fil eller släpp den i visaren för att öppna kartan. Visaren utgår från den mittpunkt som sparats i arkivet eller anpassar kartvyn till dess gränser. Panorera och zooma för att utforska kartplattorna. Välj **Visa hela täckningsområdet** för att återgå till området i filen, eller prova exemplet för att se vilka lager och attribut du kan granska.

## Det här kan du se i förhandsvisningen

PMTiles v3 lagrar kartans plattor i en enda fil. Du kan visa rasterplattor i PNG, JPEG, WebP och AVIF samt granska Mapbox Vector Tiles (MVT) och MapLibre Vector Tiles (MLT). Visaren använder en enkel stil för vektordata. Visa eller dölj lager för att fokusera på vissa objekt och välj ett objekt för att läsa dess attribut.

## Granska arkivet före publicering

Kontrollera de sparade gränserna, plattformatet och zoomintervallet för att se att arkivet täcker rätt område och har rätt detaljnivåer. Zoomintervallet gäller hela arkivet. Enskilda områden kan vara tomma eller ha färre zoomnivåer om kartplattorna där utelämnades vid exporten. Arkivet kan innehålla okomprimerade eller gzip-komprimerade data.

## Läs in kartplattor vid behov

Visaren läser PMTiles-indexet och hämtar de kartplattor som behövs från den valda filen när du panorerar eller zoomar. Kartan kan visas utan att hela arkivet först läses in i minnet. Filen stannar i webbläsaren, och förhandsvisningen använder filens kartplattor utan att hämta en separat baskarta.

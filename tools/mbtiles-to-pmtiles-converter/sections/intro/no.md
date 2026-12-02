## Konverter et MBTiles-arkiv til PMTiles v3

Åpne en `.mbtiles`-fil. Sjekk flisformat, antall fliser, zoomområde og filstørrelse før du laster ned det nye `.pmtiles`-arkivet. Prøv havnekartet som følger med, for å se hvordan konverteringen fungerer. Arkivet blir behandlet på enheten din.

## Behold de eksisterende kartflisene

Konvertereren endrer hvordan flisene lagres i arkivet. Kartinnholdet og dekningsområdet bevares. Verktøyet støtter MVT-vektorfliser og rasterfliser i PNG-, JPEG-, WebP- eller AVIF-format. Kildehenvisninger, informasjon om vektorlag og andre kartmetadata følger med. Bruk et arkiv med ett flisformat og zoomnivåer fra 0 til 26. Arkivet kan være opptil 128 MiB og ha høyst 100 000 fliser.

## Bruk PMTiles-filen på nett

PMTiles lagrer flisindeksen og kartdataene i én fil. Kartverktøy som MapLibre kan hente akkurat de byteområdene som trengs for flisene i kartutsnittet, fra en server som støtter HTTP-intervallforespørsler. Åpne resultatet i PMTiles-viseren for å sjekke arkivet før du publiserer det.

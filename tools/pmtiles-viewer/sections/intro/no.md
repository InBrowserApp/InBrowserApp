## Slik åpner du en PMTiles-fil

Velg en lokal `.pmtiles`-fil eller slipp den i viseren for å åpne kartet. Viseren starter rundt midtpunktet som er lagret i arkivet, eller tilpasser kartutsnittet til grensene. Flytt og zoom kartet for å utforske flisene. Velg **Vis hele dekningsområdet** for å gå tilbake til området i filen, eller prøv eksemplet for å se hvilke lag og objektegenskaper du kan undersøke.

## Dette kan du se i forhåndsvisningen

PMTiles v3 samler kartflisene i én fil. Du kan se rasterfliser i PNG-, JPEG-, WebP- og AVIF-format og utforske Mapbox Vector Tiles (MVT) og MapLibre Vector Tiles (MLT). Viseren bruker en enkel stil for vektordata. Slå lag av og på for å se bestemte objekter, og velg et objekt for å se egenskapene.

## Sjekk et arkiv før du publiserer det

Se på de lagrede grensene, flisformatet og zoomområdet for å sjekke at arkivet dekker riktig område og har ønsket detaljnivå. Zoomområdet gjelder arkivet som helhet. Noen områder kan være tomme eller ha færre zoomnivåer hvis flisene der ble utelatt under eksport. Arkivet kan inneholde ukomprimerte eller gzip-komprimerte data.

## Les fliser ved behov

Viseren leser PMTiles-indeksen og henter flisene den trenger fra den valgte filen når du flytter eller zoomer kartet. Kartet kan dermed vises uten at hele arkivet lastes inn i minnet først. Filen blir værende i nettleseren, og forhåndsvisningen bruker flisene i filen uten å hente et eksternt grunnkart.

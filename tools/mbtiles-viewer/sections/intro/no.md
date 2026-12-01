## Slik åpner du en MBTiles-fil

Velg en `.mbtiles`-fil eller slipp den i viseren. Viseren åpner SQLite-arkivet i nettleseren og viser området rundt det lagrede midtpunktet eller tilpasser kartutsnittet til flisdekningen. Flytt eller zoom kartet for å utforske flisene. Velg **Vis hele dekningsområdet** for å gå tilbake til datasettet. Prøv eksemplet for å se vektorlag før du åpner din egen fil.

## Rasterbilder og vektorfliser

Rasterarkiver inneholder ferdige bilder, for eksempel fliser i PNG-, JPEG-, WebP- eller AVIF-format. Vektorarkiver inneholder Mapbox Vector Tiles (MVT, ofte merket PBF). Viseren bruker en enkel kartstil. Derfor kan farger og karttekster avvike fra originalkartet. Slå vektorlag av og på for å skille ut objekter, og velg et objekt for å lese egenskapene.

## Sjekk zoomnivåer og dekning

Arkivdetaljene viser flisformat, tilgjengelige zoomnivåer og geografisk utstrekning. Et tomt område kan bety at arkivet ikke har fliser der. Vis hele dekningsområdet og zoom innenfor de tilgjengelige nivåene for å finne flisene. Dekningen og zoomnivåene gjelder arkivet som helhet. Enkelte områder kan ha færre zoomnivåer.

## Åpne et kart uten å laste det opp

MBTiles-filen blir værende i nettleseren. Viseren leser SQLite-databasen i bakgrunnen. Hvor store filer som kan åpnes, avhenger av hvor mye minne nettleseren har tilgjengelig. Forhåndsvisningen bruker flisene fra arkivet uten å hente et eksternt grunnkart.

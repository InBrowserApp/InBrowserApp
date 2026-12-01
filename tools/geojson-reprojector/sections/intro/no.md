## Slik reprojiserer du GeoJSON-filer

Åpne én eller flere .geojson- eller .json-filer. La «Koordinatsystem for inndata» stå tomt for å bruke koordinatreferansesystemet som er oppgitt i hver fil. Filer uten et oppgitt system bruker WGS 84. Hvis du kjenner koordinatsystemet for inndata, kan du oppgi det for alle filene samlet. Angi koordinatsystemet for resultatet, velg «Reprojiser filer» og last ned et enkelt resultat eller ZIP-filen.

## Hvilke koordinatsystemer kan jeg bruke?

Velg en vanlig EPSG-kode, for eksempel EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) eller koden for en UTM-sone i WGS 84. Du kan også angi en PROJ-streng eller WKT-definisjon som støttes. Verktøyet transformerer de to første koordinatverdiene og beholder eventuelle høyde- og måleverdier. Geografiske koordinater oppgis med lengdegrad først og breddegrad etterpå. Projiserte koordinater oppgis med østverdi først og nordverdi etterpå.

## Når bør du velge WGS 84 for resultatet?

Bruk EPSG:4326 for GeoJSON etter RFC 7946 med lengdegrad og breddegrad. Hvis du velger et annet system, får GeoJSON-filen en CRS-angivelse for kompatible GIS-programmer. Filene, koordinattransformasjonene og ZIP-filen blir værende i nettleseren.

## Beskjær en GeoTIFF-fil etter geografiske grenser

Åpne en GeoTIFF-fil (`.tif` eller `.tiff`), og dra ut et rektangel i forhåndsvisningen. Hvis du kjenner området du trenger, kan du i stedet angi koordinatene for grensene i vest, sør, øst og nord. Kontroller utsnittets utstrekning og pikselmål, og last ned den beskårne GeoTIFF-filen. Bruk eksempelet til å øve med et lite høyderaster.

## Angi koordinater i rasterets referansesystem

Bruk koordinatreferansesystemet som vises over grensefeltene. I et geografisk system som EPSG:4326 er X lengdegrad og Y breddegrad, begge i grader. I et projisert raster i UTM er X østkoordinaten og Y nordkoordinaten i meter. Verktøyet avgrenser utsnittet til rasteret og tar med hele piksler som overlapper rektangelet. Utstrekningen som vises, angir de faktiske yttergrensene til disse pikslene.

## Behold de opprinnelige rasterdataene

Den beskårne filen beholder koordinatreferansesystemet, pikseloppløsningen, båndene og NoData-verdien fra kildefilen. Den komprimeres tapsfritt og kan åpnes i QGIS eller et annet GIS. Verktøyet fungerer med GeoTIFF-filer med nord opp og et innebygd koordinatreferansesystem. Filene behandles i nettleseren.

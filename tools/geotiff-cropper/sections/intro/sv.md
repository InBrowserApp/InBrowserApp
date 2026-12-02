## Beskär en GeoTIFF-fil efter geografiska gränser

Öppna en GeoTIFF-fil (`.tif` eller `.tiff`) och dra upp en rektangel i förhandsvisningen. Om du känner till det område du behöver kan du i stället ange koordinater för gränserna i väster, söder, öster och norr. Kontrollera resultatets utbredning och pixelmått och ladda sedan ned den beskurna GeoTIFF-filen. Använd exemplet för att prova med ett litet höjdraster.

## Ange koordinater i rastrets referenssystem

Använd koordinatreferenssystemet som visas ovanför gränsfälten. I ett geografiskt system som EPSG:4326 är X longitud och Y latitud, båda i grader. I ett projicerat raster i UTM är X östkoordinaten och Y nordkoordinaten, båda i meter. Verktyget begränsar utsnittet till rastret och tar med hela pixlar som överlappar rektangeln. Den visade utbredningen anger de faktiska yttergränserna för dessa pixlar.

## Behåll ursprungliga rasterdata

Den beskurna filen behåller källfilens koordinatreferenssystem, pixelupplösning, band och NoData-värde. Den komprimeras utan dataförlust och kan öppnas direkt i QGIS eller ett annat GIS. Verktyget fungerar med GeoTIFF-filer som har norr uppåt och ett inbäddat koordinatreferenssystem. Filerna bearbetas i din webbläsare.

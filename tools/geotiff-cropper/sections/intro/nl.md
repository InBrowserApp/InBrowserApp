## Een GeoTIFF uitsnijden op basis van geografische grenzen

Open een GeoTIFF (`.tif` of `.tiff`) en teken een rechthoek in het rastervoorbeeld door te slepen. Als je het gewenste gebied kent, kun je ook de coördinaten van de west-, zuid-, oost- en noordgrens invoeren. Controleer het uitvoerbereik en de pixelafmetingen en download de uitgesneden GeoTIFF. Gebruik het voorbeeld om te oefenen met een klein hoogteraster.

## Coördinaten in het referentiesysteem van het raster invoeren

Gebruik het coördinatenreferentiesysteem dat boven de velden voor de grenzen staat. In een geografisch stelsel zoals EPSG:4326 staat X voor de lengtegraad en Y voor de breedtegraad, allebei in graden. Bij een geprojecteerd raster in UTM zijn X en Y de oost- en noordcoördinaten in meters. Het gereedschap beperkt de uitsnede tot het raster en neemt alle pixels mee die geheel of gedeeltelijk binnen de rechthoek vallen. Het weergegeven uitvoerbereik geeft de werkelijke buitengrenzen van die pixels aan.

## De oorspronkelijke rastergegevens behouden

De uitsnede behoudt het coördinatenreferentiesysteem, de pixelresolutie, de banden en de NoData-waarde van het bronbestand. De uitvoer wordt verliesloos gecomprimeerd en kan in QGIS of een ander GIS worden geopend. Het gereedschap werkt met GeoTIFF-bestanden met het noorden boven en een ingebed coördinatenreferentiesysteem. Het verwerkt bestanden in je browser.

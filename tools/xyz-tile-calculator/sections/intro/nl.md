## Een XYZ-tegel zoeken op breedte- en lengtegraad

Voer decimale coördinaten in, eerst de breedtegraad en dan de lengtegraad, en kies een zoomniveau. Om een item in een offlinecache te controleren, schakelt u naar het tabblad XYZ-tegel en plakt u een pad zoals `18/232798/103246.png`. De calculator gebruikt Web Mercator en vraagt nooit kaartafbeeldingen op.

Bijvoorbeeld: `35.6590699, 139.7006793` in Tokio valt bij zoomniveau 18 in `18/232798/103246`. Het TMS-pad voor hetzelfde gebied is `18/232798/158897`. Gebruik de [MBTiles-viewer](/nl/tools/mbtiles-viewer/) of [PMTiles-viewer](/nl/tools/pmtiles-viewer/) om een archief te bekijken.

## Waarom verschillen XYZ- en TMS-rijen?

Bij zoomniveau `z` heeft de wereld `2^z` kolommen en evenveel rijen. Kolommen lopen op naar het oosten. XYZ-rijen beginnen aan de noordrand en lopen op naar het zuiden. Het wereldwijde Web Mercator TMS-raster telt vanaf het zuiden, dus `TMS y = 2^z − 1 − XYZ y`.

Een quadkey codeert het pad door vier kwadranten per niveau. De lengte is gelijk aan het zoomniveau. Behoud voorloopnullen. Bij zoomniveau nul is de enige tegel `0/0/0` en is de quadkey leeg.

## De grenzen lezen

Het middelpunt is het midden in de geprojecteerde ruimte, omgerekend naar breedte- en lengtegraad. De begrenzingsrechthoek geeft WGS84-graden in de volgorde west, zuid, oost, noord. Gebruik voor geprojecteerde meters de [coördinatentransformator](/nl/tools/epsg-coordinate-transformer/).

Op een interne grens krijgt de tegel ten oosten of zuiden voorrang. Lengtegraad −180° gebruikt de eerste kolom en +180° de laatste. Breedtegraden voorbij ongeveer ±85.051129° worden afgekapt op het Web Mercator-vierkant. Zie de [OpenStreetMap-tegelformules](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).

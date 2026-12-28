## Trouver une tuile XYZ à partir de coordonnées

Saisissez les coordonnées décimales dans l’ordre latitude, longitude et choisissez un niveau de zoom. Pour vérifier une entrée de cache hors ligne, ouvrez l’onglet tuile XYZ et collez un chemin comme `18/232798/103246.png`. Le calculateur utilise Web Mercator et ne demande jamais d’images cartographiques.

Par exemple, `35.6590699, 139.7006793` à Tokyo au zoom 18 correspond à `18/232798/103246`. Le chemin TMS de la même zone est `18/232798/158897`. Utilisez le [visualiseur MBTiles](/fr/tools/mbtiles-viewer/) ou le [visualiseur PMTiles](/fr/tools/pmtiles-viewer/) pour examiner une archive.

## Pourquoi les lignes XYZ et TMS diffèrent-elles ?

Au zoom `z`, le monde comporte `2^z` colonnes et autant de lignes. Les colonnes augmentent vers l’est. Les lignes XYZ partent du bord nord et augmentent vers le sud. La grille TMS mondiale Web Mercator compte depuis le sud, donc `TMS y = 2^z − 1 − XYZ y`.

Une quadkey code le parcours parmi quatre quadrants à chaque niveau. Sa longueur égale le zoom. Conservez les zéros initiaux. Au zoom zéro, la seule tuile est `0/0/0` et la quadkey est vide.

## Lire les limites

Le centre est le milieu dans l’espace projeté, converti en latitude et longitude. L’emprise indique les degrés WGS84 dans l’ordre ouest, sud, est, nord. Pour obtenir des mètres projetés, utilisez le [transformateur de coordonnées](/fr/tools/epsg-coordinate-transformer/).

Sur une limite interne, la tuile à l’est ou au sud est choisie. La longitude −180° utilise la première colonne et +180° la dernière. Les latitudes au-delà d’environ ±85,051129° sont limitées au carré Web Mercator. Consultez les [formules de tuiles OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).

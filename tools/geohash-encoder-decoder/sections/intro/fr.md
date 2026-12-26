## Convertir des coordonnées en Geohash

Saisissez d’abord la latitude, puis la longitude, en degrés décimaux. Par exemple, `42.6, -5.6` donne `ezs42` sur cinq caractères. Avec des virgules décimales, saisissez `42,6; -5,6`. Pour des coordonnées en degrés, minutes et secondes, utilisez d’abord le [convertisseur de latitude et longitude](/fr/tools/dms-coordinate-converter/).

Pour décoder un Geohash, collez le code et copiez le centre ou l’un des coins. Les paires de coordonnées sont toujours dans l’ordre **latitude, longitude**. GeoJSON utilise l’ordre inverse. Toutes les conversions sont effectuées dans votre navigateur sans envoyer les coordonnées à un service de cartographie.

## Pourquoi le point décodé est-il différent ?

Un Geohash désigne une cellule rectangulaire d’une grille. Le décodage de `ezs42` donne pour centre `42.60498046875, -5.60302734375`. Tous les points de la cellule partagent le même code : le point d’origine ne peut donc pas être retrouvé à partir du seul code. Les coins sud-ouest et nord-est décrivent le rectangle englobant.

## Comment la longueur influe-t-elle sur la précision ?

Geohash divise alternativement la longitude et la latitude, en commençant par la longitude. Chaque caractère encode cinq décisions et divise la cellule précédente en 32 cellules plus petites. Un code raccourci désigne une cellule parente plus grande. La taille affichée estime la largeur à la latitude du centre et la hauteur le long d’un méridien à l’aide d’un modèle sphérique de la Terre. Les cellules rétrécissent vers les pôles.

Des points proches peuvent se trouver de part et d’autre d’une limite de grille et avoir des préfixes très différents. Pour mesurer une distance, utilisez le [calculateur de distance GPS](/fr/tools/latitude-longitude-distance-calculator/) avec les coordonnées d’origine.

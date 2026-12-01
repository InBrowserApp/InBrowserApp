## Comment reprojeter des Shapefiles

Ouvrez un ou plusieurs ZIP contenant des Shapefiles, ou sélectionnez ensemble les fichiers .shp, .dbf, .shx et .prj. Les fichiers associés doivent porter le même nom de base. Laissez le champ SCR source vide pour utiliser le .prj de chaque jeu de données. Si le .prj est absent ou incorrect, saisissez le SCR source vous-même. Choisissez le SCR cible et sélectionnez Reprojeter les jeux de données.

## Ce qui change dans les fichiers de sortie

La reprojection transforme les coordonnées X et Y, actualise l’index des géométries et inscrit le SCR cible dans un nouveau fichier .prj. Les attributs du .dbf, l’encodage du .cpg et les valeurs Z et M sont conservés. Vous pouvez choisir un code EPSG, une chaîne PROJ ou une définition WKT de système horizontal pris en charge.

## Comment utiliser le ZIP téléchargé

Téléchargez le ZIP d’un jeu de données ou celui du lot entier. Décompressez l’archive et ouvrez le .shp avec ses fichiers associés dans votre SIG. Les fichiers convertis restent disponibles si un autre jeu de données nécessite un SCR source différent. La reprojection et la création du ZIP se font dans votre navigateur.

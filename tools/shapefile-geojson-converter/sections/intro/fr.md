## Convertir un Shapefile en GeoJSON

Ouvrez un Shapefile ZIP ou sélectionnez ensemble les fichiers associés. Le fichier `.shp` contient la géométrie et le fichier `.dbf` contient les attributs. Ajoutez le fichier `.prj` pour permettre la reprojection des coordonnées en WGS 84. Si vos données incluent un fichier `.cpg` qui précise l’encodage des attributs textuels, ajoutez-le également. En l’absence de fichier de projection, les coordonnées comprises dans les plages de longitude et de latitude sont interprétées en WGS 84. Si l’entrée comporte plusieurs couches, choisissez la couche qui vous intéresse, vérifiez son aperçu et téléchargez son GeoJSON.

## Convertir un GeoJSON en Shapefile ZIP

Ouvrez un GeoJSON dont les coordonnées WGS 84 sont dans l’ordre longitude, latitude. Téléchargez le ZIP et extrayez tous ses fichiers dans le même dossier avant d’ouvrir le fichier `.shp` dans un SIG. Chaque couche contient la géométrie, un index, une table attributaire DBF, un fichier de projection WGS 84 et un fichier d’encodage UTF-8. Si les géométries sont de types différents, les points, lignes et polygones sont placés dans des couches distinctes. Les entités GeoJSON sans géométrie sont ignorées.

## Qu’est-ce qui change lors de la conversion ?

Chaque couche d’un Shapefile utilise un seul type de géométrie. Le format DBF limite les noms de champs à 10 octets. Les noms longs peuvent être raccourcis. Les valeurs complexes des attributs GeoJSON peuvent changer de représentation ou être omises. Le Shapefile exporté utilise des géométries à deux dimensions. Conservez le fichier source si vous avez besoin des noms de champs d’origine, des valeurs imbriquées ou de l’altitude. La conversion se déroule entièrement dans votre navigateur.

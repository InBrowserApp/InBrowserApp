## Convertir un GeoPackage en GeoJSON

Ouvrez un fichier `.gpkg` et choisissez une couche vectorielle ou une table attributaire. L’outil affiche les entités spatiales sur la carte et prépare les données sélectionnées sous forme d’une collection d’entités GeoJSON (`FeatureCollection`). Il transforme les coordonnées prises en charge en longitudes et latitudes WGS 84. Les tables attributaires sont exportées sous forme d’entités dont la géométrie vaut `null`.

## Convertir du GeoJSON en GeoPackage

Ouvrez un fichier `.geojson` ou `.json` en WGS 84. Vous pouvez utiliser une collection d’entités (`FeatureCollection`), une entité (`Feature`) ou une géométrie seule. L’outil crée un GeoPackage contenant une couche vectorielle, que vous pouvez ouvrir dans un logiciel SIG de bureau. Le fichier inclut les géométries, les propriétés et une définition du système de coordonnées WGS 84.

## Comment sont stockées les coordonnées et les propriétés

La conversion conserve l’altitude lorsque la géométrie possède une coordonnée Z. À l’export GeoJSON, les coordonnées sont exprimées en longitude et latitude, avec l’altitude lorsqu’elle est disponible. Les objets et tableaux des propriétés GeoJSON sont stockés sous forme de texte JSON dans le GeoPackage. Lorsqu’un champ GeoPackage contient des données binaires, le GeoJSON les stocke sous forme de texte Base64. Les noms de propriétés réservés ou en conflit sont adaptés aux colonnes du GeoPackage. Les identifiants d’origine des entités GeoJSON sont conservés dans une colonne distincte. L’aperçu d’une couche volumineuse peut se limiter à un échantillon. Le téléchargement inclut toute la couche sélectionnée.

## Convertir des fichiers sans les envoyer en ligne

La conversion dans les deux sens se fait dans votre navigateur. Essayez l’exemple pour explorer un GeoPackage qui contient plusieurs couches, ou ouvrez votre propre fichier et téléchargez le résultat.

## Comment reprojeter des fichiers GeoJSON

Ouvrez un ou plusieurs fichiers .geojson ou .json. Laissez le champ SCR source vide pour utiliser le système de coordonnées de référence déclaré dans chaque fichier. Les fichiers sans déclaration de SCR utilisent WGS 84 par défaut. Pour imposer un même SCR source à tout le lot, saisissez-le dans ce champ. Indiquez le SCR cible, choisissez Reprojeter les fichiers, puis téléchargez un résultat ou l’archive ZIP.

## Quels systèmes de coordonnées peut-on utiliser ?

Choisissez un code EPSG courant comme EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator) ou celui d’une zone UTM en WGS 84. Vous pouvez aussi saisir une chaîne PROJ ou une définition WKT prise en charge. L’outil transforme les deux premières valeurs de chaque coordonnée et conserve les valeurs d’altitude ou de mesure éventuelles. En coordonnées géographiques, saisissez la longitude, puis la latitude. En coordonnées projetées, saisissez la coordonnée est, puis la coordonnée nord.

## Quand choisir une sortie en WGS 84

Utilisez EPSG:4326 pour produire un GeoJSON conforme à la RFC 7946 avec des coordonnées en longitude et latitude. Pour les autres SCR cibles, le GeoJSON reprojeté contient une déclaration de SCR destinée aux logiciels SIG compatibles. Les fichiers, la transformation des coordonnées et la création du ZIP restent dans votre navigateur.

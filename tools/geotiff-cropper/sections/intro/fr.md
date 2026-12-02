## Découper un GeoTIFF selon une emprise géographique

Ouvrez un GeoTIFF (`.tif` ou `.tiff`) et tracez un rectangle en faisant glisser le pointeur sur l’aperçu du raster. Si vous connaissez la zone souhaitée, saisissez ses coordonnées ouest, sud, est et nord. Vérifiez l’emprise de sortie et les dimensions en pixels, puis téléchargez le GeoTIFF découpé. Utilisez l’exemple pour vous familiariser avec l’outil sur un petit raster d’altitude.

## Saisir les coordonnées dans le système du raster

Utilisez le système de coordonnées de référence indiqué au-dessus de l’emprise. Dans un système géographique comme EPSG:4326, X représente la longitude et Y la latitude, en degrés. Pour un raster en projection UTM, X et Y correspondent aux coordonnées est et nord, en mètres. L’outil limite la découpe à l’emprise du raster et inclut tous les pixels entiers qui recoupent le rectangle. L’emprise de sortie indique les limites réelles de ces pixels.

## Conserver les données du raster d’origine

Le fichier découpé conserve le système de coordonnées, la résolution des pixels, les bandes et la valeur NoData du fichier d’origine. La compression est sans perte. Vous pouvez ouvrir le résultat dans QGIS ou un autre SIG. L’outil accepte les GeoTIFF avec le nord en haut et un système de coordonnées intégré. Le traitement des fichiers se fait dans votre navigateur.

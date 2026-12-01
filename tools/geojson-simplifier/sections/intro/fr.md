## Comment simplifier un fichier GeoJSON

Ouvrez un fichier GeoJSON dont les coordonnées sont des longitudes et latitudes WGS 84. Fixez le pourcentage de sommets à conserver, puis appliquez la simplification. Sur la carte, passez d’Original à Simplifié, comparez le nombre de sommets et la taille des fichiers, puis téléchargez le GeoJSON obtenu. Simplifier les lignes et les contours des polygones peut accélérer le chargement du fichier sur une carte web.

## Que signifie le pourcentage ?

Le pourcentage s’applique aux sommets qu’il est possible de supprimer. Une valeur de 35 % demande par exemple de conserver environ 35 % de ces sommets. Les extrémités des lignes et les jonctions à préserver peuvent faire monter le pourcentage global. Les limites communes qui coïncident sont simplifiées ensemble. Le traitement cherche à conserver chaque entité polygonale, même si les petits trous et certaines parties des entités multiparties peuvent perdre en détail.

## Ce que conserve le GeoJSON simplifié

L’outil conserve les identifiants et les attributs des entités ainsi que les coordonnées des points. Les lignes et polygones simplifiés utilisent la longitude et la latitude. Gardez le fichier d’origine si vous avez besoin de l’altitude pour ces géométries. Avant d’utiliser un faible pourcentage, examinez le résultat à l’échelle d’affichage prévue. Le fichier d’origine, l’aperçu cartographique et le traitement restent dans votre navigateur.

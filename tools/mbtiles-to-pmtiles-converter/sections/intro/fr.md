## Convertir une archive MBTiles en PMTiles v3

Ouvrez un fichier `.mbtiles` et téléchargez l’archive `.pmtiles` obtenue. Avant de la télécharger, vérifiez le format et le nombre de tuiles, la plage de zoom et la taille du fichier de sortie. Essayez la carte de port fournie en exemple pour voir comment se déroule la conversion. L’archive est traitée sur votre appareil.

## Conserver les tuiles de votre carte

Le convertisseur modifie la façon dont les tuiles sont regroupées et préserve le contenu et la couverture de la carte. Il prend en charge les tuiles vectorielles MVT et les tuiles raster PNG, JPEG, WebP ou AVIF. Il conserve aussi les mentions d’attribution, les informations sur les couches vectorielles et les autres métadonnées de la carte. Utilisez une archive de 128 MiB au maximum, contenant jusqu’à 100 000 tuiles dans un seul format, avec des niveaux de zoom compris entre 0 et 26.

## Utiliser le fichier PMTiles sur le Web

PMTiles rassemble l’index des tuiles et les données de la carte dans un seul fichier. Des outils cartographiques comme MapLibre peuvent demander uniquement les octets des tuiles visibles à un serveur qui prend en charge les requêtes HTTP par plages d’octets. Ouvrez le résultat dans la Visionneuse PMTiles pour vérifier l’archive avant de la publier.

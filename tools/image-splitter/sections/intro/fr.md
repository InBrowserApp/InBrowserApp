## Comment découper une photo en plusieurs images ?

Choisissez une image fixe au format PNG, JPEG ou WebP, déposez-la sur la page ou collez une capture d’écran. Réglez le nombre de lignes et de colonnes. L’aperçu se met à jour immédiatement. Vous pouvez utiliser jusqu’à 10 lignes et 10 colonnes.

- **Panorama ou carrousel.** Avec une ligne et trois colonnes, une photo de 3 240 × 1 080 px donne trois carrés de 1 080 px de côté.
- **Capture d’écran tout en longueur.** Utilisez une colonne et deux lignes pour séparer la moitié supérieure de la moitié inférieure.
- **Grille de photos.** Choisissez trois lignes et trois colonnes pour obtenir neuf images.

Sélectionnez une partie pour voir ses dimensions exactes en pixels et la télécharger en PNG. L’archive ZIP contient toutes les parties, numérotées de gauche à droite sur chaque ligne, en commençant par le haut. Les numéros et les lignes restent visibles uniquement dans l’aperçu.

## Que se passe-t-il si les dimensions ne sont pas divisibles par le nombre de lignes ou de colonnes ?

La résolution d’origine est conservée. Chaque coupe passe entre deux pixels, ce qui peut créer un écart d’un pixel entre deux parties voisines. Par exemple, une photo de 1 000 px de large découpée en trois colonnes donne des largeurs de 333, 334 et 333 px. Aucun pixel n’est perdu ni dupliqué sur les bords.

Pour obtenir des parties de taille identique, utilisez d’abord l’outil de [recadrage d’images](/tools/image-cropper/). Choisissez une largeur divisible par le nombre de colonnes et une hauteur divisible par le nombre de lignes. Pour extraire des éléments de jeu séparés par des espaces ou des marges, utilisez l’outil pour [créer et découper une feuille de sprites](/tools/sprite-sheet-tool/).

## Qualité des fichiers et confidentialité

L’image reste dans votre navigateur. Le format PNG préserve la transparence et évite une nouvelle compression JPEG. Les fichiers peuvent être plus volumineux que le JPEG d’origine. L’image source est limitée à 50 Mio et 40 mégapixels. Les très grandes parties peuvent dépasser la taille maximale de la zone de dessin du navigateur. Pour réunir plusieurs images en une seule, utilisez l’outil d’[assemblage d’images](/tools/image-combiner/).

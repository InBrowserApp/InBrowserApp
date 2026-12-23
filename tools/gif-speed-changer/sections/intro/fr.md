## Comment accélérer ou ralentir un GIF

Ouvrez un GIF animé ou essayez la balle rebondissante. Choisissez une vitesse ou déplacez le curseur. Sélectionnez **Lire** pour prévisualiser le résultat. Changer la vitesse arrête l’aperçu afin de recommencer à la première image. À 1×, vous pouvez vérifier l’original. Téléchargez le nouveau GIF lorsque le rythme vous convient.

Utilisez 0,5× pour laisser plus de temps à la lecture d’un enregistrement d’écran. Une animation de trois secondes durera environ six secondes. À 2×, elle durera environ 1,5 seconde. Les durées affichées couvrent un seul passage, quel que soit le nombre de répétitions du GIF.

## Pourquoi la durée peut-elle différer de la valeur attendue ?

Le GIF stocke les délais par pas de 10 ms. L’outil divise le délai de chaque image par la vitesse, applique les limites et arrondit le total cumulé aux 10 ms les plus proches. Il répartit ainsi les arrondis entre les images. À 2×, deux images consécutives de 50 ms au début deviennent 30 ms et 20 ms, conservant un total de 50 ms.

De nombreux navigateurs affichent environ 100 ms les images sans délai ou dont le délai est inférieur à 20 ms. Cet outil utilise cette estimation pour ces images. Les délais ajustés restent compris entre 20 ms et 655,35 secondes. Un GIF déjà à 20 ms par image ne peut pas être accéléré davantage ici. La lecture réelle peut varier selon le logiciel utilisé.

## Que conserve le fichier ?

L’outil modifie le rythme sans réencoder les images. L’ordre des images, les dimensions, les couleurs, la transparence, les réglages de boucle et les métadonnées intégrées restent intacts. La taille du fichier change généralement peu. Pour la réduire, utilisez le [compresseur GIF](/fr/tools/gif-compressor/) ou [redimensionnez le GIF](/fr/tools/gif-resizer/).

Le traitement s’effectue dans ce navigateur. Choisissez un GIF animé de 25 Mo et 500 images maximum. Chaque côté peut atteindre 4096 pixels. La largeur multipliée par la hauteur et le nombre d’images ne doit pas dépasser 100 millions de pixels.

## Mesurer un tracé SVG

Copiez le texte dans l’attribut `d` d’un seul élément `<path>`. Collez-le sans les guillemets. Le navigateur estime la longueur totale en unités utilisateur SVG locales avec `getTotalLength()`. L’aperçu est ajusté sans modifier les mesures. La boîte englobante indique les limites géométriques avant épaisseur du contour, marqueurs et transformations.

Essayez `M0 0 H3 V4 Z`. Les deux premiers côtés mesurent 3 et 4 unités. La commande de fermeture `Z` ajoute une diagonale de 5 unités, soit un périmètre de 12. Sans `Z`, la longueur passe à 7.

## Trouver un point sur une courbe

Déplacez le curseur pour placer un marqueur à un pourcentage de la distance totale. À 50 % du triangle fermé, il se trouve à 6 unités du départ en `(3, 3)`. Sur une courbe de Bézier, la moitié de la distance peut différer du point de paramètre 0,5. Le navigateur utilise `getPointAtLength()`. Une nouvelle commande de déplacement commence un sous-tracé distinct. L’espace ne contribue pas à la longueur, le marqueur peut donc sauter.

## Utiliser la longueur pour animer un contour

Pour un tracé continu, donnez à `stroke-dasharray` et `stroke-dashoffset` la longueur copiée, puis animez le décalage jusqu’à zéro avec des [images clés CSS](/fr/tools/css-animation-generator/). Utilisez des valeurs sans unité. Si l’élément définit `pathLength`, utilisez cette échelle pour les tirets. Chaque sous-tracé recommence le motif.

Le même tracé peut sembler plus grand ou plus petit selon viewBox, la taille CSS et les transformations. Une unité utilisateur ne correspond pas forcément à un pixel d’écran. Vérifiez l’ensemble dans la [visionneuse SVG](/fr/tools/svg-viewer/). Les courbes et arcs peuvent donner des estimations légèrement différentes selon le navigateur.

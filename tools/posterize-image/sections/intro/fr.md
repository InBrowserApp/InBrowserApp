## Comment postériser une photo ?

Choisissez une image PNG, JPEG ou WebP ou essayez l’exemple. Pour créer une affiche ou préparer un modèle à peindre, commencez par **4 niveaux par couche**. Essayez 2 pour accentuer les formes ou 8 pour garder les détails d’un visage. Comparez le résultat à l’original en taille réelle avant de le télécharger.

## Combien de couleurs obtient-on ?

La postérisation, aussi appelée isohélie, arrondit séparément le rouge, le vert et le bleu au niveau le plus proche. Avec 4 niveaux, chaque couche prend la valeur 0, 85, 170 ou 255. Exemple pour un pixel RVB : `(60, 150, 220)` → `(85, 170, 255)`. Pour les pixels opaques, 4 niveaux par couche donnent **jusqu’à 64 couleurs RVB**, contre 8 au maximum avec 2 niveaux.

Pour des points noirs et blancs, essayez le [tramage](../image-dithering/). Pour obtenir des tracés modifiables, [vectorisez le résultat](../image-vectorizer/).

Le PNG conserve les dimensions en pixels et la transparence de l’original. Sur les pixels semi-transparents, les arrondis du navigateur peuvent modifier légèrement les valeurs RVB sans toucher au canal alpha.

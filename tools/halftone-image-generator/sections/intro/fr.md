## Comment créer une trame de demi-teintes ?

Ouvrez une image fixe PNG, JPEG ou WebP, ou essayez la photo d’Apollo 11. Pour un effet journal, partez de **12 px** entre les points, en noir sur blanc. Pour une affiche de BD, essayez le bleu marine sur jaune pâle. Un contraste marqué détache le sujet du fond.

Sélectionnez **Taille réelle** avant le téléchargement. Un aperçu redimensionné peut griser les points ou faire apparaître des ondulations (moiré). Le PNG garde les dimensions d’origine en pixels. Pour calculer la couverture moyenne d’encre d’une case, les pixels transparents comptent pour zéro. Le point de cette case peut toutefois les recouvrir.

## Quel espacement choisir ?

Sur 1 200 px de large, une rangée compte 100 points à 12 px d’intervalle et 50 à 24 px. Resserrez les points pour préserver les détails des visages et des lettres. Espacez-les pour voir la trame de loin. Si le format final est imposé, [redimensionnez d’abord l’image](../image-resizer/).

La luminosité moyenne de chaque case détermine la taille du point. Dans les tons foncés, l’encre s’étend depuis le centre. Les tons clairs laissent voir davantage de papier. Un gris moyen couvre environ la moitié de la case. Les points peuvent se toucher dans les ombres et les couleurs se mêler sur les bords.

## Trame régulière ou diffusion de pixels ?

La taille des points varie sur une grille régulière. Le [tramage en noir et blanc](../image-dithering/) répartit des pixels noirs et blancs pour simuler des gris sur un écran monochrome. Pour un dégradé fluide sans points, utilisez le [générateur d’images en bichromie](../duotone-image-generator/).

Le résultat est un PNG opaque destiné à la création graphique. L’outil ne produit pas de séparations CMJN et ne règle pas la linéature de la presse.

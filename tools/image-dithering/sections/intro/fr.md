## Transformer une photo en points noirs et blancs

Choisissez un PNG, JPEG ou WebP fixe, ou essayez l’exemple. Commencez à **100 %** pour conserver les nuances des visages et des ciels. Réduisez l’intensité pour obtenir des contours plus nets dans un logo. À **0 %**, un seuil de luminosité unique transforme chaque pixel en noir ou en blanc.

Comparez le résultat à l’original et passez à la taille réelle pour examiner le motif de points. L’aperçu ajusté peut sembler gris, car le navigateur réduit ensemble les points voisins. Téléchargez le PNG pour conserver les dimensions en pixels d’origine.

## Fonctionnement du tramage Floyd–Steinberg

Chaque pixel est composé sur fond blanc et converti en valeur de luminosité. Il est remplacé par la valeur noire ou blanche la plus proche. À pleine intensité, la différence est transmise à quatre pixels voisins qui restent à traiter. Le pixel de droite reçoit 7/16 ; les trois pixels en dessous reçoivent 3/16, 5/16 et 1/16 de gauche à droite.

Par exemple, une zone gris moyen devient un mélange de points noirs et blancs. Vue de loin, la trame suggère un ton intermédiaire alors que le résultat ne contient que deux couleurs.

## Préparer une image pour l’encre électronique ou l’impression thermique

[Redimensionnez d’abord l’image](/tools/image-resizer/) à la résolution de l’appareil. Pour un écran de 800 × 480 pixels, préparez une image de 800 × 480 pixels avant le tramage. Un redimensionnement ultérieur peut brouiller le motif et réintroduire du gris.

Le PNG utilise des pixels noirs et blancs opaques. Son encodage peut employer plus d’un bit par pixel. Si votre logiciel exige un BMP 1 bit, ouvrez le PNG téléchargé dans le [convertisseur BMP](/tools/image-to-bmp-converter/) et choisissez l’option 1 bit.

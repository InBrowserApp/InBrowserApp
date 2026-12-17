## Comment remplacer une couleur dans une image

Ouvrez une image fixe au format PNG, JPEG ou WebP. Sélectionnez un pixel dans l’aperçu pour prélever sa couleur d’origine ou saisissez un code hexadécimal à six chiffres. Choisissez une nouvelle couleur ou rendez les pixels correspondants transparents. Comparez le résultat à l’original avant de télécharger le PNG. Votre image reste dans le navigateur.

Par exemple, pour passer un logo de l’orange au bleu, indiquez `#FF8800` comme couleur d’origine et `#2563EB` comme nouvelle couleur. Avec une tolérance de zéro, seuls les pixels dont les valeurs RVB correspondent exactement sont modifiés. Toutes les zones de cette couleur sont concernées, même si elles sont éloignées les unes des autres.

## Comment fonctionne la tolérance ?

Si les contours d’une image JPEG présentent des nuances légèrement différentes, augmentez progressivement la tolérance. Le curseur règle la distance maximale entre les couleurs dans l’espace RVB, exprimée en pourcentage de la distance entre le noir et le blanc. À 100 %, tous les pixels visibles sont sélectionnés. Ils prennent tous la même couleur, si bien qu’une tolérance élevée peut effacer les ombres et les textures.

## Rendre une couleur unie transparente

Pour retirer un fond blanc, choisissez le blanc et activez la transparence. Les détails blancs du sujet disparaîtront eux aussi. Pour une photo dont le fond est complexe, essayez l’[outil de suppression de l’arrière-plan](/fr/tools/image-background-remover/).

Le damier indique la transparence et ne figure pas dans le PNG. Lorsque vous remplacez une couleur par une autre, chaque pixel conserve son opacité d’origine. Lorsque vous activez la transparence, les pixels correspondants deviennent entièrement transparents. Le PNG conserve les dimensions d’origine en pixels et utilise 8 bits par canal.

## Créer un fond CSS répétitif

Choisissez un motif et réglez son espacement. Pour les points, modifiez le diamètre ; pour une grille ou des rayures, modifiez l’épaisseur des lignes. Utilisez les sélecteurs de couleur ou collez des couleurs hexadécimales. Copiez le CSS et placez la déclaration dans une règle comme `.card { … }`.

Par exemple, choisissez Grille, un espacement de 24 px et une épaisseur de 1 px. Le résultat ressemble à du papier quadrillé, avec une ligne tous les 24 pixels CSS dans les deux sens. En portant l’espacement à 48 px, les lignes restent aussi fines.

## Comment les motifs se répètent-ils ?

Un dégradé radial crée un point. Les points décalés utilisent deux couches décalées. Deux dégradés linéaires perpendiculaires forment une grille. Les rayures se répètent selon l’axe du dégradé : modifier l’angle change donc aussi leur direction. Un damier utilise un dégradé conique à quatre quadrants. Un carré de 16 px nécessite une tuile de 32 × 32 px pour répéter les deux couleurs.

Le navigateur dessine ces motifs sans télécharger d’image. La propriété raccourcie `background` remplace les réglages de fond précédents du même élément. Pour une transition de couleur continue, essayez le [générateur de dégradés CSS](../css-gradient-generator/).

## Puis-je placer le motif sur une photo ?

Choisissez un fond transparent pour laisser les espaces transparents. L’aperçu montre le motif sur des surfaces claires et foncées. Seul le motif figure dans le CSS. Pour conserver une photo existante, placez le motif sur un élément distinct au-dessus.

Utilisez le [sélecteur de couleur](../color-picker/) pour retrouver une couleur de marque. Pour du texte sur un motif, [vérifiez le contraste](../color-contrast-checker/) avec les deux couleurs. Une zone unie derrière le texte peut aider si une couleur est trop proche de celle du texte.

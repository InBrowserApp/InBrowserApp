## Transformer une image en art ASCII

Choisissez un fichier PNG, JPEG ou WebP fixe, ou essayez l’exemple. Réglez la largeur selon l’endroit où vous collerez le texte. Commencez avec 80 caractères pour un terminal ou essayez 120 pour une image plus détaillée. Copiez le résultat ou téléchargez un fichier texte brut.

Une silhouette bien marquée sur un fond simple fonctionne généralement mieux qu’une scène chargée. Utilisez l’[outil de recadrage d’image](/fr/tools/image-cropper/) pour retirer les distractions ou cadrer un visage.

## Comment l’image devient du texte

Chaque caractère représente la luminosité d’une petite zone. Sur fond clair, les zones sombres utilisent des caractères denses comme `@` et `#`. Les zones claires utilisent des points ou des espaces. Inversez la correspondance pour du texte clair sur fond sombre. Les zones transparentes se fondent dans le fond choisi.

La plupart des caractères à chasse fixe sont plus hauts que larges. Le convertisseur considère chaque cellule comme deux fois plus haute que large. Une image carrée de 80 caractères de large produit donc 40 lignes. Le résultat est limité à 320 lignes.

## Conserver l’alignement de l’image

Utilisez une police à chasse fixe et conservez les espaces et les sauts de ligne. Pour un README Markdown, collez l’art dans un bloc de code délimité. Si les lignes se replient, réduisez la largeur. Le fichier TXT ne contient que des caractères : il utilise donc les couleurs et la police de votre éditeur.

Pour créer de grandes lettres à partir d’une phrase, essayez le [générateur d’art ASCII](/fr/tools/ascii-art-generator/). Pour extraire des mots écrits d’une image, utilisez [Image en texte (OCR)](/fr/tools/image-to-text-converter/).

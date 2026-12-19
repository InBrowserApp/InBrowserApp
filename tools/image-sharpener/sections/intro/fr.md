## Comment améliorer la netteté d’une image

Choisissez un PNG, JPEG ou WebP fixe. Commencez à 100 % et comparez les vues originale et accentuée. Sélectionnez **Taille réelle** pour examiner les petits caractères, cheveux ou textures. Faites défiler pour vérifier différentes parties d’une grande photo. L’aperçu ajusté peut masquer de petits changements.

Pour une numérisation légèrement floue, essayez d’abord 50 %. Augmentez l’intensité jusqu’à distinguer les traits. Si des halos clairs apparaissent près des lettres sombres, réduisez-la. Chaque réglage repart des pixels d’origine. Le téléchargement utilise toujours l’intensité sélectionnée, même pendant la comparaison avec l’original.

## Que fait un masque flou ?

Un masque flou soustrait une copie adoucie de l’original, puis ajoute une fraction de cette différence à chaque canal de couleur. Ici, la copie adoucie utilise un voisinage pondéré de 3 × 3. À 100 %, une valeur de canal de 120 avec une moyenne locale de 110 devient 130. À 50 %, elle devient 125. Les zones uniformes restent inchangées.

L’accentuation augmente le contraste local. Elle peut aussi amplifier le bruit et les artefacts JPEG. Elle ne peut pas récupérer les détails perdus à cause d’un fort flou de mouvement ou d’une mise au point manquée. Pour régler la luminosité ou le contraste global, essayez [luminosité et contraste](/fr/tools/image-brightness-contrast/).

## Que contient le fichier enregistré ?

Le PNG conserve les dimensions décodées et la transparence. Les pixels voisins transparents contribuent moins à la moyenne locale, ce qui évite que leurs couleurs masquées débordent sur les contours. Le navigateur crée un nouveau fichier sans copier les métadonnées d’origine. La limite est de 12 mégapixels et 8192 pixels par côté. Pour un résultat plus petit, [redimensionnez l’image](/fr/tools/image-resizer/) avant l’accentuation.

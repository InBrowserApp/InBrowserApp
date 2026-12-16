## Comment appliquer des filtres CSS à une image

Réglez les curseurs sur l’exemple ou choisissez un PNG, JPEG ou WebP fixe sur votre appareil. L’image reste dans votre navigateur. Passez à l’original pour comparer l’effet, puis copiez la déclaration dans une règle CSS pour votre image. Le fichier d’origine reste inchangé.

Pour une vignette de produit plus vive, essayez `filter: contrast(110%) saturate(125%);`. Pour afficher une image monochrome jusqu’au survol, appliquez `filter: grayscale(100%);` à l’image et `filter: none;` au survol. Gardez les informations importantes visibles sans survol sur les écrans tactiles.

## Pourquoi l’ordre des filtres compte

Le navigateur applique les fonctions de gauche à droite. Par exemple, `grayscale(100%) sepia(100%)` donne une teinte brun chaud. L’ordre inverse produit finalement une image en niveaux de gris. Le générateur utilise l’ordre affiché dans les réglages et omet les valeurs neutres. Réinitialiser rétablit `filter: none;`.

La luminosité, le contraste et la saturation restent inchangés à 100 %. Des valeurs plus élevées augmentent l’effet. La rotation de teinte décale les couleurs d’un angle, tandis que le flou utilise des pixels CSS. Les bords flous peuvent dépasser l’image. L’aperçu les coupe au cadre.

## Que modifie un filtre CSS ?

Un filtre sur un conteneur affecte aussi son texte et ses enfants. Ciblez l’image elle-même pour garder les légendes nettes. Pour flouter la zone derrière un panneau translucide, utilisez `backdrop-filter` sur le panneau. Les effets CSS sont réversibles, ne masquez donc jamais des informations privées avec le flou.

Pour enregistrer les pixels ajustés en PNG, utilisez l’[ajusteur de luminosité et de contraste](/fr/tools/image-brightness-contrast/). Pour modifier le contour visible, essayez le [générateur CSS clip-path](/fr/tools/css-clip-path-generator/).

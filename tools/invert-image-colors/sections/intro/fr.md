## Comment inverser les couleurs d’une image

Choisissez un PNG, JPEG ou WebP fixe, déposez-le ici ou collez une image du presse-papiers. Comparez l’original au négatif, puis téléchargez le PNG inversé aux dimensions originales en pixels. Le traitement reste dans votre navigateur.

Utilisez cet outil pour transformer une capture sombre en impression claire, inverser un dessin au trait noir et blanc ou prévisualiser un négatif noir et blanc numérisé. Toutes les couleurs changent. Pour modifier une seule couleur, utilisez le [remplacement de couleur d’image](/fr/tools/image-color-replacer/).

## Que devient chaque pixel ?

Pour chaque canal rouge, vert et bleu, soustrayez sa valeur sur 8 bits de 255. Le noir devient blanc, le rouge devient cyan et `RGB(32, 100, 220)` devient `RGB(223, 155, 35)`. L’image conserve son orientation.

L’opacité reste identique. Les zones entièrement transparentes restent invisibles. La conversion des couleurs du navigateur et les arrondis aux contours translucides peuvent légèrement modifier les valeurs RGB. Le PNG contient les pixels rendus. Les métadonnées originales de l’appareil photo ne sont pas copiées.

## Puis-je transformer un négatif argentique en positif ?

L’inversion d’une numérisation monochrome donne une image positive. Les films couleur ont souvent un masque orange qu’une simple inversion ne peut pas corriger. Pour une numérisation monochrome aux noirs délavés, réglez la [luminosité et le contraste](/fr/tools/image-brightness-contrast/) après inversion.

Utilisez des fichiers de 64 Mio et 12 mégapixels maximum, sans dépasser 8192 pixels par côté. Pour les fichiers plus grands, [redimensionnez l’image](/fr/tools/image-resizer/) au préalable.

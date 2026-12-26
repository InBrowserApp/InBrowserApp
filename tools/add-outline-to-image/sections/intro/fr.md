## Comment ajouter un contour blanc à un PNG

Déposez un PNG ou WebP fixe sur fond transparent. Un contour blanc apparaît autour du sujet détouré. Réglez son épaisseur de 1 à 64 pixels et choisissez une couleur ou saisissez un code hexadécimal à six chiffres. Téléchargez le résultat en PNG. Le damier indique la transparence et n’est pas enregistré.

Essayez le blanc sur un logo destiné à une page sombre, ou un contour foncé pour détacher un produit clair d’un fond pâle. L’aperçu s’adapte à votre écran. L’image téléchargée conserve ses pixels à leur taille d’origine.

## Pourquoi la zone de travail s’agrandit-elle ?

L’outil ajoute de l’espace sur chaque côté, égal à l’épaisseur du contour, pour laisser de la place même à une forme qui touche le bord. Une image de 600 × 400 px avec un contour de 12 px devient **624 × 424 px**. Les marges transparentes existantes sont conservées. Utilisez d’abord [Rogner les bords transparents](../transparent-image-trimmer/) pour supprimer l’espace superflu.

## Que deviennent les trous et les bords doux ?

Les pixels opaques à au moins 50 % définissent la forme. Un calque de couleur unie s’étend depuis cette forme dans toutes les directions, avec des coins arrondis et un bord extérieur adouci. L’image d’origine est placée dessus : la couleur du contour peut donc transparaître dans les zones translucides. Les petits espaces et trous peuvent se refermer lorsque l’épaisseur augmente. Utilisez un trait plus fin pour préserver la séparation des lettres et des petits détails.

Un fond blanc reste un fond. Pour une photo sans transparence, commencez par l’[outil de suppression du fond](../image-background-remover/). Pour un cadre rectangulaire autour de toute l’image, utilisez [Ajouter une bordure à une image](../add-border-to-image/).

L’outil fonctionne dans votre navigateur avec des images fixes jusqu’à 6 mégapixels et 6000 pixels par côté. Le résultat est un PNG matriciel pour le numérique ou l’impression. Il ne contient pas de tracé de découpe vectoriel.

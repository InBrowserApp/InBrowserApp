## Convertir des sous-titres Blu-ray SUP ou PGS en SRT avec l’OCR

1. Ouvrez un fichier `.sup` ou `.pgs` extrait d’une piste de sous-titres Blu-ray. L’outil lit les images et les codes temporels sur votre appareil.
2. Choisissez la langue du texte affiché dans les images, puis sélectionnez **Reconnaître le texte**. Le navigateur charge le moteur OCR et les données de langue, puis traite les images localement.
3. Utilisez **Précédent**, **Suivant** ou **Aller au sous-titre** pour vérifier chaque image et corriger son texte. Sélectionnez **Télécharger le SRT** pour enregistrer les sous-titres relus avec leurs horodatages d’origine.

## Pourquoi les sous-titres PGS nécessitent-ils une reconnaissance de texte ?

Le format PGS enregistre chaque sous-titre sous forme d’image. Les mots sont visibles, mais l’image ne contient pas les caractères nécessaires à un fichier SRT. L’OCR reconnaît les lettres dans chaque image. Vérifiez l’orthographe, la ponctuation et les sauts de ligne, en particulier dans les textes stylisés, les panneaux et les génériques. Si l’OCR manque un sous-titre, vous pouvez saisir son texte vous-même. Si vous relancez l’OCR, il remplit les champs vides et conserve le texte existant.

## Que deviennent les horodatages des sous-titres ?

Le convertisseur reprend les temps d’apparition et de disparition d’origine et les inscrit dans le SRT à la milliseconde près. Par exemple, une image affichée de `00:00:01,023` à `00:00:03,017` conserve cet intervalle dans le SRT exporté. Le fichier SRT inclut les sous-titres qui contiennent du texte et possèdent un temps de fin. Il conserve le texte et les horodatages. Le positionnement des images, leurs couleurs et leurs styles typographiques disparaissent à l’export.

## Ajouter une date sur des photos

Choisissez une ou plusieurs photos fixes JPEG, PNG ou WebP. L’aperçu utilise la date de prise de vue d’origine de chaque photo lorsqu’elle existe. Choisissez un coin, la taille et la couleur du texte, puis décidez d’inclure ou non l’heure. Passez d’une photo à l’autre pour vérifier que l’inscription laisse visibles les visages et détails importants.

Téléchargez la photo sélectionnée ou tout le lot en ZIP. Par exemple, pour un voyage de trois jours, conservez la date de l’appareil de chaque photo et appliquez le même style à toutes. Pour des scans d’un même événement, saisissez une date et appliquez-la au lot.

## D’où vient la date ?

L’outil lit le champ EXIF `DateTimeOriginal`. Une valeur de l’appareil `2024:06:15 18:30:12` peut apparaître sous la forme **2024-06-15 18:30**. L’heure reste celle de l’appareil, même si le navigateur utilise un autre fuseau. Si l’horloge de l’appareil était incorrecte, modifiez la date ou l’heure avant l’export.

Les applications de messagerie et les captures d’écran omettent souvent la date de prise de vue. La date de modification peut simplement être celle de la copie : l’outil laisse donc les dates absentes vides. Utilisez le [visualiseur EXIF](/fr/tools/exif-viewer/) pour examiner les métadonnées d’origine.

## Que change la copie téléchargée ?

L’inscription devient partie intégrante des pixels. L’original reste inchangé. La copie conserve les dimensions et l’orientation affichées. Les JPEG sont réencodés en JPEG, ce qui peut légèrement réduire la qualité. Les entrées PNG et WebP produisent des copies PNG avec transparence conservée. Les métadonnées d’origine ne sont pas copiées. Pour un nom, une mention de droits ou un logo, utilisez l’[outil de filigrane](/fr/tools/image-watermark/).

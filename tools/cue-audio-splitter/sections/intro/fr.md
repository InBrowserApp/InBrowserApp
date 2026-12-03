## Comment découper un album FLAC ou WAV avec un fichier CUE ?

1. Choisissez ou déposez l’album entier et le fichier `.cue` correspondant. Vous pouvez les ajouter ensemble ou séparément.
2. Vérifiez les titres, les positions de début et les durées dans la liste des pistes. Si les positions semblent incorrectes, essayez le fichier CUE fourni avec l’album.
3. Sélectionnez **Découper en pistes**. Téléchargez chaque piste séparément ou sélectionnez **Tout télécharger en ZIP** pour récupérer l’ensemble des pistes.

Un album FLAC donne des pistes FLAC, et un album WAV PCM donne des pistes WAV. L’outil prend en charge l’audio en 16 ou 24 bits et préserve les échantillons, la fréquence d’échantillonnage et les canaux. Le nom de chaque fichier contient le numéro et le titre de la piste. Lorsque ces informations sont disponibles, les métadonnées de sortie incluent le titre, l’artiste, l’album et le numéro de piste. Le traitement se fait sur votre appareil.

## Comment le fichier CUE délimite les pistes

Un fichier CUE est un fichier texte qui répertorie les pistes d’un enregistrement. Chaque position `INDEX 01` indique le début d’une piste en minutes, secondes et trames CD. Par exemple, `03:12:37` correspond à 3 minutes, 12 secondes et 37/75 de seconde. L’outil place chaque coupe à l’échantillon correspondant.

Le son compris entre le début de l’intervalle `INDEX 00` et la position `INDEX 01` suivante reste dans la piste précédente. Le son qui précède le début de la première piste est inclus dans celle-ci, ce qui permet de conserver l’enregistrement complet. Si le fichier CUE fait référence à plusieurs fichiers, utilisez un fichier CUE correspondant au seul fichier audio de l’album à découper.

## Pourquoi certains titres contiennent-ils des caractères illisibles ?

Les anciens fichiers CUE peuvent utiliser un encodage propre à une langue ou à une région. Si le sélecteur **Encodage du fichier CUE** s’affiche, choisissez l’encodage qui affiche correctement les titres avant de lancer le découpage. Vous pouvez aussi enregistrer le fichier CUE en UTF-8 dans un éditeur de texte, puis l’ouvrir à nouveau.

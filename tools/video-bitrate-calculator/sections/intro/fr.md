## Quel débit vidéo respecte une limite de taille ?

Choisissez **Débit vidéo**, saisissez la durée et la taille cible, puis le débit combiné des pistes audio. Copiez le résultat en kbps dans le réglage de débit moyen de votre encodeur. Pour une vidéo muette, saisissez 0 pour l’audio.

Une vidéo de 10 minutes dure 600 secondes. Une cible de 150 MB permet 2000 kbps au total. Avec 128 kbps d’audio, il reste **1872 kbps** pour la vidéo.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Le calculateur arrondit le débit vidéo disponible à l’entier inférieur en kbps. Un octet contient huit bits. Les unités sont décimales : 1 MB vaut 8000 kilobits, 1 GB vaut 1000 MB et 1 Mbps vaut 1000 kbps.

## Estimer la taille avant l’enregistrement

Choisissez **Taille du fichier** et saisissez les débits moyens vidéo et audio. Pour une heure à 8 Mbps de vidéo et 128 kbps d’audio, la taille estimée est **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657.6 MB`

Pour une vidéo à débit variable, utilisez les débits moyens. Le débit maximal ou la résolution ne suffit pas à prédire la taille finale. Les métadonnées du conteneur, les sous-titres et les variations de l’encodeur peuvent dépasser la limite. Gardez une marge et vérifiez le fichier final.

Pour examiner un enregistrement existant, utilisez [Visionneuse d’informations multimédias](/fr/tools/media-info-viewer/). Pour réduire un fichier terminé, utilisez [Compresser une vidéo](/fr/tools/video-compressor/).

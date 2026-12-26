## Comment compresser un fichier en .gz

Choisissez un fichier ou déposez-le dans le cadre en pointillés. La compression démarre automatiquement. Comparez les tailles et téléchargez le résultat. Par exemple, `access.log` devient `access.log.gz`. Le fichier d’origine reste intact.

Gzip est sans perte. La décompression restaure chaque octet, y compris les fins de ligne et l’encodage d’origine du texte. Le nom du téléchargement conserve l’extension d’origine, mais cet outil n’enregistre pas le nom du fichier source dans l’en-tête gzip. Pour ouvrir un fichier `.gz`, utilisez la [visionneuse d’archives](/fr/tools/archive-viewer/) ou exécutez `gunzip access.log.gz` dans un terminal.

## Quand gzip permet-il de gagner de l’espace ?

Les journaux, exports CSV, fichiers JSON et ressources web contiennent souvent du texte répété. Gzip utilise DEFLATE pour encoder efficacement les séquences répétées. Si un fichier CSV de 10 Mo est compressé à 2 Mo, vous économisez 8 Mo, soit 80 %. Un fichier minuscule peut grossir, car gzip ajoute un en-tête et une fin de fichier. Les images JPEG, vidéos et archives ZIP sont déjà compressées et diminuent souvent très peu.

Les fichiers sont traités localement. Le navigateur a besoin d’espace pour le résultat compressé : les fichiers très volumineux peuvent donc dépasser les ressources disponibles sur votre appareil.

## Gzip, ZIP ou TAR.GZ ?

Utilisez gzip lorsqu’un service demande un fichier `.gz` unique. Pour partager plusieurs fichiers avec leurs noms et dossiers, utilisez le [créateur ZIP](/fr/tools/zip-creator/). Pour obtenir un fichier `.tar.gz`, regroupez d’abord les fichiers dans une archive TAR, puis compressez ce fichier `.tar` ici. Renommer un fichier ZIP en `.gz` ne le convertit pas.

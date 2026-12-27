## Organiser les photos par date de prise de vue

Sélectionnez des photos JPEG, HEIC, PNG ou TIFF provenant d’un ou plusieurs appareils. Choisissez un format de date, vérifiez les noms proposés et téléchargez le ZIP. Extrayez-le dans un nouveau dossier et triez par nom de fichier pour voir les photos dans l’ordre des prises de vue. Vos fichiers d’origine restent en place.

Par exemple, une photo nommée `IMG_4081.JPG` prise le 5 mars 2024 à 14:07:09 devient `2024-03-05_14-07-09.JPG`. En conservant le nom d’origine, vous obtenez `2024-03-05_14-07-09_IMG_4081.JPG`. Si plusieurs photos portent le même nom, l’outil ajoute `_002`, `_003` et ainsi de suite dans l’ordre de sélection. Les noms longs peuvent être raccourcis et les caractères problématiques remplacés pour l’extraction.

## Pourquoi certaines photos sont ignorées

L’outil lit la balise EXIF `DateTimeOriginal` telle qu’enregistrée par l’appareil, sans conversion de fuseau horaire. Vérifiez que les horloges des appareils concordent avant de réunir des collections. La date de modification d’un fichier peut changer lors d’une copie ou d’une modification et ne sert donc jamais de remplacement.

Les captures d’écran, les images modifiées et les photos issues de messageries n’ont souvent pas de date et d’heure de prise de vue complètes. Vérifiez un fichier dans la [visionneuse EXIF](/fr/tools/exif-viewer/) ou utilisez l’[outil de renommage par lot](/fr/tools/batch-file-renamer/) pour numéroter les fichiers sans date.

Le ZIP contient le contenu original des fichiers, y compris les données de localisation. Utilisez le [nettoyeur de métadonnées d’image](/fr/tools/image-metadata-cleaner/) sur les copies renommées avant de les partager si vous souhaitez supprimer ces informations.

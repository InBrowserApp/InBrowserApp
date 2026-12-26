## Exporter les métadonnées photo dans un tableau

Sélectionnez plusieurs photos originales ou déposez-les ensemble. Vérifiez le tableau, choisissez d’inclure ou non les coordonnées GPS et téléchargez le CSV UTF-8. Chaque fichier possède une ligne dans l’ordre de sélection, même si deux noms sont identiques. Dans Excel ou un autre tableur, filtrez par modèle d’appareil ou triez par date de prise de vue.

## Lire les réglages dans le CSV

La date de prise de vue provient de la balise EXIF `DateTimeOriginal`. L’heure `2025:04:12 16:30:00` devient `2025-04-12 16:30:00` sans conversion de fuseau horaire. La date de modification du fichier ne la remplace jamais.

Le temps de pose est exprimé en secondes. Une vitesse de 1/250 s devient `0.004`. Une photo prise à f/2.8 avec une focale de 50 mm a un nombre d’ouverture de `2.8` et une distance focale de `50`. Marque, modèle, objectif, ISO et taille en octets occupent des colonnes distinctes.

## Pourquoi certaines cellules sont-elles vides ?

Une image lisible peut manquer de certaines balises sélectionnées, voire de toutes. Les captures d’écran et applications de messagerie omettent souvent les données EXIF. Un fichier illisible peut être endommagé ou dans un format non pris en charge. Tous restent dans le CSV pour comparer la liste aux originaux. Utilisez le [visualiseur EXIF](../exif-viewer/) pour examiner un fichier en détail.

Les coordonnées sont exclues par défaut. Activez-les seulement si vous souhaitez partager les lieux enregistrés. Le CSV utilise des degrés décimaux et des valeurs négatives pour le sud et l’ouest. Vérifiez aussi les noms et heures avant de partager. Pour retirer les métadonnées des photos, utilisez le [nettoyeur de métadonnées d’image](../image-metadata-cleaner/).

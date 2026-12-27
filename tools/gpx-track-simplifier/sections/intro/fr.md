## Réduire un fichier GPX à 500 points de trace

Si votre GPS accepte 500 points et que votre fichier en contient 5 000, saisissez 500 comme limite. Le décompte couvre toutes les traces du fichier. Les itinéraires et points de cheminement sont distincts et ne comptent pas dans cette limite.

Alternez entre les traces d’origine et simplifiée sur la carte. Vérifiez les virages serrés, lacets et intersections avant de télécharger. Si la ligne coupe un virage, augmentez la limite ou [divisez la trace](../gpx-track-merge-split/) en fichiers plus petits. La distance affichée suit le trajet horizontal entre les coordonnées et exclut les interruptions entre segments.

## Quels points sont conservés ?

L’outil supprime d’abord les points qui contribuent peu à la forme de la trace, avant les virages plus marqués. Il conserve le premier et le dernier point de chaque segment. Une boucle fermée nécessite des points supplémentaires pour montrer l’aller et le retour au départ. Le minimum dépend du fichier.

Les points conservés gardent leurs coordonnées, altitudes, horodatages et extensions d’origine. Supprimer un point supprime aussi les mesures de fréquence cardiaque, de cadence ou d’autres capteurs qui y sont associées. Gardez l’original pour analyser l’entraînement. Les résumés de l’appareil peuvent toujours décrire l’enregistrement complet.

## La simplification masque-t-elle ma position ?

Non. Les itinéraires, points de cheminement et métadonnées restent dans le fichier et la trace peut toujours révéler votre domicile. Utilisez l’[outil de découpe GPX](../gpx-track-trimmer/) pour supprimer le début ou la fin avant le partage. Examinez le fichier exporté dans le [visualiseur GPX](../gpx-viewer/).

## Exporter les échantillons d’entraînement d’un fichier FIT

Ouvrez une activité ou un parcours `.fit` provenant d’une montre Garmin, d’un compteur vélo ou d’une application d’entraînement. Vérifiez l’aperçu et téléchargez un CSV UTF-8 pour Excel ou un autre tableur. Le traitement reste dans votre navigateur. Les coordonnées GPS sont désactivées par défaut. Même sans elles, les horodatages et mesures de capteurs peuvent être personnels.

## Lire le CSV

Chaque enregistrement FIT devient une ligne dans l’ordre d’origine. Les intervalles d’enregistrement peuvent varier. Utilisez les horodatages UTC pour tracer l’entraînement dans le temps. Les horodatages relatifs ne deviennent pas des dates calendaires. Si le fichier contient plusieurs fichiers FIT joints, le numéro de fichier identifie chaque partie.

Les colonnes n’apparaissent que lorsque les données existent. Les cellules vides indiquent une mesure manquante. Par exemple, une séance de vélo en salle peut contenir `power_w` et `heart_rate_bpm` sans trace GPS. Une mesure de 0 W reste zéro. La vitesse est en mètres par seconde, la distance et l’altitude en mètres. La vitesse et l’altitude améliorées priment sur les champs standard.

## Ce que l’export exclut

Le CSV utilise des noms de colonnes anglais stables et des points décimaux. Il couvre les champs d’enregistrement courants et omet résumés de tours, événements et champs personnalisés de développeur. La cadence est en cycles par minute tels qu’enregistrés et peut différer des pas par minute d’une application de course. Pour examiner l’itinéraire ou télécharger un GPX, ouvrez le [lecteur FIT](../fit-viewer/). Pour une trace GPX, utilisez [GPX vers CSV](../gpx-to-csv-converter/).

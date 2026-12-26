## Exporter les données d’entraînement TCX pour Excel

Ouvrez une activité ou un parcours `.tcx` en UTF-8, vérifiez l’aperçu et téléchargez un CSV en UTF-8. Chaque point de parcours devient une ligne dans l’ordre du fichier. Utilisez les numéros de tour et de trace pour regrouper les échantillons. Les horodatages conservent leurs décalages de fuseau horaire d’origine. Les intervalles d’enregistrement peuvent varier, utilisez donc la colonne de temps pour les graphiques.

## Lire les mesures

Seules les colonnes contenant des données apparaissent. Une sortie à vélo en salle peut par exemple contenir `heart_rate_bpm` et `power_w` sans parcours. Une cellule vide indique une mesure absente ou invalide. Une puissance enregistrée de 0 W reste égale à zéro. La distance et l’altitude sont en mètres et la vitesse en mètres par seconde.

La vitesse, la puissance et la cadence de course proviennent des extensions Garmin TPX. Le CSV sépare la cadence de course de celle du cyclisme et conserve le nombre d’origine par minute. Certains appareils comptent les foulées, donc une valeur de 85 peut correspondre à 170 pas par minute.

## Quelles données restent privées ?

Le traitement reste dans votre navigateur. Les coordonnées GPS sont désactivées par défaut. Le CSV utilise des en-têtes anglais et des points décimaux et exclut les noms, notes et résumés de tours. Les heures et mesures des capteurs peuvent néanmoins identifier un entraînement. Pour examiner un parcours, ouvrez le [visualiseur TCX](../tcx-viewer/). Pour un fichier FIT, utilisez [FIT en CSV](../fit-to-csv-converter/).

## Comparer les couleurs Lab cibles et mesurées

Utilisez ce calculateur Delta E 2000 par lots pour vérifier les mesures de couleur d’épreuves d’impression, d’échantillons d’emballage ou de séries de production. Ouvrez un CSV ou collez des lignes provenant d’un tableur. Chaque ligne associe une cible à un échantillon mesuré. Les deux ensembles de valeurs CIELAB doivent provenir des mêmes conditions de mesure, notamment du même illuminant et du même observateur.

Sélectionnez **Essayer un exemple** pour voir le format. Les colonnes obligatoires sont `target_l`, `target_a`, `target_b`, `measured_l`, `measured_a` et `measured_b`. Vous pouvez ajouter un nom ou un identifiant facultatif dans `sample`. Les colonnes peuvent être placées dans n’importe quel ordre.

## Vérifier les échantillons selon la tolérance

CIEDE2000 combine les variations de clarté, de chroma et de teinte en une seule valeur d’écart de couleur, notée ΔE00. Une valeur nulle signifie que les coordonnées Lab fournies sont identiques. Utilisez la tolérance convenue pour votre travail. Par exemple, la paire bleue de l’exemple présente un ΔE00 de 2.0425. Elle doit être vérifiée avec une tolérance de 2 et se trouve dans la tolérance avec un seuil de 2.1. Le contrôle utilise le résultat non arrondi avec sa précision complète. Les échantillons égaux à la tolérance sont considérés comme conformes.

Utilisez **Afficher les lignes à vérifier** pour trouver les échantillons hors tolérance et les lignes dont les valeurs doivent être corrigées. Aucun écart de couleur n’est calculé pour une ligne dont les coordonnées Lab manquent ou sont illisibles.

## Télécharger un rapport d’écart de couleur

Le CSV des résultats comprend tous les échantillons, les deux ensembles de valeurs Lab, la tolérance, le résultat ΔE00 et son état. Un filtre modifie les lignes affichées à l’écran. Le CSV téléchargé contient toujours tout le lot pour être partagé avec un fournisseur ou conservé avec les relevés de mesure. Le traitement s’effectue dans votre navigateur.

[Notes d’implémentation et données de test de Sharma, Wu et Dalal](https://www.hajim.rochester.edu/ece/sites/gsharma/ciede2000/)

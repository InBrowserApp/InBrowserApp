## Convertir un Plus Code en coordonnées GPS

Un Plus Code, aussi appelé Open Location Code, désigne une zone rectangulaire. Il peut décrire une entrée de livraison ou un lieu de rendez-vous sans adresse postale. Collez un code complet avec le signe plus pour obtenir le centre et les deux coins. Les coordonnées restent dans votre navigateur.

Par exemple, `8FVC2222+22` a son centre à `47.0000625, 8.0000625`. Le premier nombre est la latitude et le second la longitude. Tous les points de la cellule partagent le code, donc le décodage ne peut pas retrouver la mesure GPS initiale.

## Utiliser un Plus Code court

Une adresse locale peut afficher seulement `2222+22` suivi d’un nom de lieu. Saisissez uniquement le code puis un point proche comme `47, 8` dans cet exemple. Le convertisseur rétablit le préfixe manquant en recherchant la cellule correspondante la plus proche. Il ne recherche pas les noms de lieux.

Le même code court peut désigner de nombreux lieux. Une référence éloignée peut donner un résultat erroné. Vérifiez les coordonnées et partagez le code complet si le destinataire est ailleurs.

## Choisir la précision

Pour générer un code, saisissez latitude et longitude en degrés décimaux. Pour les degrés, minutes et secondes, utilisez d’abord le [convertisseur de coordonnées](/fr/tools/dms-coordinate-converter/). Avec des virgules décimales, saisissez `47,0000625; 8,0000625`.

Les 10 caractères par défaut excluent le signe plus. La cellule mesure environ 14 mètres de haut et jusqu’à 14 mètres de large à l’équateur. Un 11e caractère la divise en cinq lignes et quatre colonnes. Davantage de chiffres n’améliorent pas la précision du capteur GPS. La [spécification Open Location Code](https://github.com/google/open-location-code/blob/main/Documentation/Specification/specification.md) définit jusqu’à 15 caractères significatifs. Pour une autre grille, utilisez le [convertisseur Geohash](/fr/tools/geohash-encoder-decoder/).

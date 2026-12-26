## Calculer les vitesses et avances en fraisage

Commencez par la vitesse de coupe et l’avance par dent indiquées par le fabricant pour la matière et l’opération. Saisissez le diamètre de coupe effectif et le nombre de dents qui coupent à chaque tour. Pour une fraise en bout classique à quatre dents, saisissez 4. Le changement d’unité convertit les valeurs saisies : vous pouvez ainsi utiliser un tableau en pouces sur une fraiseuse CNC métrique.

### De la vitesse de coupe au régime de broche

À chaque tour, l’arête parcourt une distance de `π × diamètre`. Pour un diamètre en millimètres et une vitesse de coupe en m/min, utilisez `régime = 1000 × vitesse de coupe / (π × diamètre)`. Pour les pouces et les pieds par minute (SFM), remplacez 1000 par 12.

L’avance par dent correspond à la distance parcourue par la fraise entre deux dents successives ; elle est souvent appelée « chip load » dans les tableaux d’outillage. Multipliez-la par le nombre de dents effectives pour obtenir l’avance par tour, puis par le régime de broche pour obtenir l’avance de table en mm/min ou en pouces par minute (IPM).

### Que faire si la machine ne peut pas atteindre la valeur cible ?

Une fraise de 10 mm à 120 m/min donne environ 3819,72 tr/min. En arrondissant à 3819 tr/min, avec quatre dents et 0,05 mm par dent, on obtient `3819 × 4 × 0,05 = 763,8 mm/min`.

Si l’avance est limitée à 600 mm/min, la broche doit ralentir à `600 / (4 × 0,05) = 3000 tr/min` pour conserver la même avance par dent. La vitesse de coupe réelle descend à environ 94,25 m/min. Si le régime maximal de la broche est encore inférieur, cette limite prévaut.

Vérifiez que le régime obtenu dépasse le minimum de la broche et que la vitesse de coupe réduite convient à l’outil et à la pièce. L’engagement radial, l’amincissement du copeau, le porte-à-faux de l’outil et la rigidité de la machine influencent l’avance par dent adaptée. Le calculateur ne compense pas ces facteurs.

Pour les perçages sur un cercle, utilisez le [calculateur de cercle de perçage](/fr/tools/bolt-circle-calculator/) pour obtenir les coordonnées des centres. Vous pouvez aussi [mesurer un dessin CAO](/fr/tools/cad-measurement/) avant la mise en place.

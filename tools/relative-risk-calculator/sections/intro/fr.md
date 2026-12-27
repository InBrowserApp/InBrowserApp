## Calculer le risque relatif à partir d’un tableau 2×2

Comparez deux groupes indépendants observés pendant la même période. Saisissez le nombre d’événements dans la première colonne et le nombre sans événement dans la seconde. Comptez chaque observation une seule fois. Le groupe B est la référence. Vous pouvez coller deux lignes d’un tableur sans libellés ni totaux. Les calculs restent dans votre navigateur.

Supposons que 20 commandes sur 100 de l’entrepôt A soient arrivées en retard, contre 10 sur 100 de l’entrepôt B. Chargez l’exemple ou collez ces effectifs.

```text
20 80
10 90
```

Le risque de livraison en retard est de 20 % dans A et de 10 % dans B. Le risque relatif est de 2 : une livraison en retard était deux fois plus probable dans A. La différence absolue est de 10 points de pourcentage. Inverser les lignes donne un rapport de risques de 0,5 et une différence de −10 points de pourcentage.

## Rapport de risques et odds ratio

Le risque divise le nombre d’événements par l’effectif du groupe. La cote divise le nombre d’événements par celui des non-événements. Dans l’exemple, l’odds ratio est `(20/80)/(10/90) = 2.25`. La cote est supérieure de 125 %, tandis que le risque est supérieur de 100 %. Les deux rapports peuvent différer considérablement pour des événements fréquents.

Si les observations ont été sélectionnées selon le résultat, comme dans une étude cas-témoins, les proportions des lignes ne permettent généralement pas d’estimer les risques dans la population. Utilisez l’odds ratio pour ce type d’étude. Pour des observations appariées sur les mêmes sujets, envisagez le [test de McNemar](../mcnemar-test-calculator/).

## Lire les intervalles de confiance à 95 %

Le calculateur utilise la méthode logarithmique de Katz pour le risque relatif et celle de Woolf pour l’odds ratio de l’échantillon. Chaque intervalle est calculé sur l’échelle logarithmique puis retransformé. Dans l’exemple, les intervalles approximatifs vont de 0,987 à 4,05 pour le RR et de 0,994 à 5,09 pour l’OR. Tous deux contiennent 1 : malgré les estimations ponctuelles, les données sont compatibles avec une absence de différence.

Une cellule nulle supprime les deux intervalles. Le calculateur conserve les effectifs initiaux sans ajouter 0,5. Pour les petits échantillons indépendants, le [test exact de Fisher](../fishers-exact-test-calculator/) fournit un test exact d’association. Pour estimer un seul taux d’événement, utilisez le [calculateur d’intervalle de confiance](../confidence-interval-calculator/).

## Quand utiliser le test exact de Fisher

Ce test compare deux groupes indépendants lorsque chaque observation présente l’un de deux résultats. Il convient aux petits effectifs, y compris aux cellules nulles, pour lesquels l’[approximation du khi-deux](../chi-square-test-calculator/) peut être peu fiable. Comptez chaque observation une seule fois. Des réponses appariées des mêmes personnes avant et après un changement nécessitent une méthode pour données appariées, comme le test de McNemar.

## Saisir un tableau de contingence 2×2

Supposons que 1 client sur 10 du groupe A ait renouvelé son abonnement, contre 11 sur 14 dans le groupe B. Saisissez les renouvellements sous **Oui** et les non-renouvellements sous **Non**. Collez ces deux lignes dans une cellule ou chargez l’exemple.

```text
1   9
11  3
```

Le rapport des cotes observé est `(1 × 3) / (9 × 11)`, soit environ **0,0303**. Il compare les cotes, pas les pourcentages de renouvellement. Un numérateur nul donne 0 et un dénominateur nul donne ∞. Aucune correction n’est ajoutée. Un logiciel qui fournit une estimation conditionnelle du rapport des cotes peut donner un autre nombre.

## Interpréter les valeurs p

Les totaux des lignes et des colonnes étant fixés, le nombre de renouvellements dans A suit une loi hypergéométrique sous l’hypothèse d’indépendance. La valeur p bilatérale additionne les probabilités de tous les tableaux aussi probables ou moins probables que le tableau observé. Ici, **p ≈ 0,00275946**. Cela indique une association, sans montrer la cause de la différence.

Utilisez un test unilatéral seulement si vous avez choisi la direction avant d’examiner les données. Pour des cotes plus faibles dans A, comptez les tableaux comportant au plus un renouvellement dans A ; pour des cotes plus élevées, ceux qui en comportent au moins un. Les deux queues incluent le tableau observé. Pour les expériences plus grandes visant à mesurer la hausse de conversion, essayez le [calculateur de test A/B](../ab-test-significance-calculator/).

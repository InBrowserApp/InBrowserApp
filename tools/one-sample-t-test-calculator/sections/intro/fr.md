## Comparer une moyenne d’échantillon à une cible

Le test t pour un échantillon examine si la moyenne d’une population diffère d’une valeur donnée lorsque son écart-type est inconnu. Collez les observations ou saisissez la taille, la moyenne et l’écart-type de l’échantillon. Utilisez l’écart-type calculé avec `n − 1` au dénominateur de la variance. Tous les calculs sont effectués dans votre navigateur.

Une équipe de livraison veut vérifier un objectif de 30 minutes. Huit durées en minutes sont `29 30 31 32 32 33 34 35`. Leur moyenne est 32 et leur écart-type d’échantillon est 2. La différence est de **2 minutes**. Avec 7 degrés de liberté, la statistique t vaut environ 2,828 et la valeur p bilatérale environ 0,0255. L’intervalle de confiance bilatéral à 95 % pour la moyenne de la population va approximativement de 30,33 à 33,67 minutes.

## Test unilatéral ou bilatéral ?

Choisissez l’hypothèse alternative avant d’examiner les données. Utilisez le test bilatéral si une différence dans l’un ou l’autre sens importe. Si la question initiale est de savoir si la moyenne dépasse 30 minutes, la valeur p unilatérale supérieure est d’environ 0,0127. Pour une moyenne inférieure à 30, elle est d’environ 0,9873. L’alternative modifie la valeur p. L’intervalle affiché est toujours bilatéral.

L’erreur standard est `s / √n`. Divisez la moyenne de l’échantillon moins la cible par cette erreur standard pour obtenir t. Sous l’hypothèse nulle et les hypothèses du test, la valeur p mesure la fréquence d’une statistique au moins aussi extrême dans la direction choisie. Une valeur p élevée ne prouve pas l’égalité.

## Quand utiliser un autre test

Les observations doivent être indépendantes. Pour les petits échantillons, vérifiez l’asymétrie marquée et les valeurs aberrantes et n’utilisez le test que si la population est approximativement normale. Pour deux groupes indépendants, utilisez le [test t de Welch](../two-sample-t-test-calculator/). Pour deux mesures sur les mêmes unités, utilisez le [test t apparié](../paired-t-test-calculator/). Pour estimer une moyenne sans tester de cible, utilisez le [calculateur d’intervalle de confiance](../confidence-interval-calculator/).

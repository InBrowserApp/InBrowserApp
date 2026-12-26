## Comparer plusieurs moyennes de groupes

Une analyse de variance à un facteur (ANOVA) compare une variable numérique entre des groupes indépendants définis par un facteur. Comparez par exemple les notes de trois classes suivant des méthodes d’enseignement différentes. Collez un groupe par colonne, sans ligne d’en-tête. Chaque groupe doit contenir au moins deux valeurs. Les tailles des groupes peuvent différer. Les cellules vides sont ignorées dans leur colonne respective.

## Lire le tableau ANOVA

Dans l’exemple, les groupes sont `1, 2, 3`, `3, 4, 5` et `5, 6, 7`. Leurs moyennes sont 2, 4 et 6. L’hypothèse nulle suppose que toutes les moyennes des populations sont égales.

La somme des carrés (SS) intergroupes est de 24 et celle intragroupe de 6. Divisez chacune par ses degrés de liberté (df) pour obtenir son carré moyen (MS). Avec trois groupes et neuf observations, les degrés de liberté sont 2 et 6. Le rapport des deux carrés moyens donne **F(2, 6) = 12** et une **valeur p unilatérale à droite de 0,008**.

L’êta carré (η²) est la SS intergroupes divisée par la SS totale. Ici, 24 / 30 = 0,8 : l’appartenance au groupe représente donc 80 % de la variation observée. Cela ne prouve pas à lui seul une causalité.

## Quand ce test est-il adapté ?

Le test F classique suppose des observations indépendantes, des résidus approximativement normaux et des variances de population égales. Comparez les écarts-types des échantillons et recherchez les valeurs aberrantes, surtout si les tailles des groupes diffèrent. Pour deux groupes indépendants de variances inégales, utilisez le [test t de Welch pour deux échantillons](../two-sample-t-test-calculator/). Pour des mesures avant et après sur les mêmes personnes, utilisez le [test t apparié](../paired-t-test-calculator/).

Une petite valeur p indique qu’au moins une moyenne diffère. Elle ne précise pas quels groupes diffèrent. Utilisez une procédure de comparaisons multiples comme le test de Tukey pour examiner les paires.

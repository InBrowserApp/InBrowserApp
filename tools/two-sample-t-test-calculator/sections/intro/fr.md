## Quand utiliser un test t à deux échantillons ?

Utilisez le test t de Welch pour comparer les moyennes de deux groupes indépendants, même si leurs tailles ou variances diffèrent. Par exemple, comparez les notes de deux groupes d’étudiants. Si les mêmes étudiants ont passé les deux tests, utilisez plutôt un test apparié. Les observations doivent aussi être indépendantes au sein de chaque groupe. Pour de petits échantillons, recherchez des distributions approximativement normales sans valeurs aberrantes extrêmes.

Saisissez la taille, la moyenne et l’**écart-type d’échantillon** de chaque groupe (avec `n − 1`). Si vous avez les notes individuelles, calculez ces résumés séparément avec la [calculatrice d’écart-type](../standard-deviation-percentile-calculator/). Les deux écarts-types d’échantillon doivent ici être positifs.

## Lire la valeur p et l’intervalle de confiance

Supposons que 30 étudiants du groupe A aient une moyenne de 85 points et un écart-type de 10. Dans B, 25 étudiants ont une moyenne de 79 et un écart-type de 12. La différence observée est de **6 points**. L’intervalle de confiance à 95 % de la différence des moyennes de population va d’environ −0,07 à 12,07 points.

L’erreur standard est `SE = √(10²/30 + 12²/25)`. Diviser 6 par cette erreur donne `t ≈ 1,99`. La formule de Welch donne environ 46,83 degrés de liberté. Si les moyennes de population sont égales et les hypothèses respectées, la probabilité d’observer une statistique t au moins aussi extrême dans l’un ou l’autre sens est d’environ **5,25 %**.

Au seuil de signification de 5 %, ce résultat ne permet pas de rejeter l’égalité des moyennes. L’intervalle inclut zéro et permet aussi un avantage important pour A. Le test n’établit pas l’équivalence. Pour estimer une seule moyenne de population, utilisez la [calculatrice d’intervalle de confiance](../confidence-interval-calculator/).

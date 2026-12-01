## Ajuster une droite à des couples de données

Collez deux colonnes d’un tableur dans **Données X et Y**, avec X en premier et Y en second. Utilisez un couple par ligne. Une tabulation, une espace ou un point-virgule peut séparer les deux valeurs. Omettez les en-têtes. X est la variable explicative et Y est la variable à expliquer.

L’exemple utilise les couples `(1, 3)`, `(2, 5)`, `(3, 7)` et `(4, 8)`. Leur droite des moindres carrés est `ŷ = 1,7x + 1,5`. La pente de `1,7` indique que la valeur ajustée de Y augmente de 1,7 unité pour chaque unité de X. L’ordonnée à l’origine de `1,5` est la valeur ajustée pour `X = 0`.

## Lire l’ajustement et le nuage de points

La méthode des moindres carrés ordinaires choisit la droite qui minimise la somme des carrés des résidus verticaux. Un résidu est la valeur observée de Y moins sa valeur ajustée. Le nuage de points montre les observations et la droite ajustée sur l’intervalle des X observés. Comparez-les pour voir à quel point les observations suivent la droite.

R² est la part de la variation observée de Y qu’explique la droite ajustée avec un terme constant. Dans l’exemple, R² vaut environ `0,98`. Si toutes les valeurs de Y sont identiques, la droite ajustée est horizontale et R² n’est pas défini. Si toutes les valeurs de X sont identiques, il n’existe pas de droite de régression unique de cette forme.

## Prédire une valeur de Y

Saisissez une **Valeur de X** pour évaluer la droite ajustée. Pour `X = 4`, l’exemple donne une valeur prédite de Y de `8,3`. La valeur observée est `8`, donc son résidu vaut `−0,3`. Une prédiction en dehors de l’intervalle des X observés est une extrapolation et peut être moins fiable.

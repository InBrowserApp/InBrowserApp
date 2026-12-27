## Comment lire un diagramme Q-Q normal ?

Collez une colonne de mesures ou de résidus d’un modèle dans l’échantillon A. L’axe vertical porte les observations triées et l’axe horizontal les quantiles correspondants de la loi normale centrée réduite. Si les points sont proches d’une droite, la forme de la distribution est globalement compatible avec une loi normale.

Dans l’exemple, la valeur médiane 6 est associée au quantile théorique 0. La plus grande observation, 15, se situe au-dessus de la droite de référence. Elle dépasse ce que laisse prévoir la dispersion au centre de la distribution. Vérifiez la donnée d’origine et examinez la disposition des points voisins avant de juger une observation atypique. Le diagramme Q-Q ne suffit pas à établir la normalité.

## Comment sont calculés les quantiles de la loi normale et la droite de référence ?

Pour le rang i parmi n valeurs triées, la probabilité associée est `(i − a) / (n + 1 − 2a)`. Comme dans la fonction `ppoints` de R, a vaut 3/8 jusqu’à 10 observations incluses et 1/2 au-delà. L’inverse de la fonction de répartition de la loi normale centrée réduite donne l’abscisse de chaque point. D’autres conventions peuvent déplacer légèrement les points aux extrémités.

La droite passe par les deux points qui associent les premier et troisième quartiles théoriques à ceux de l’échantillon. Ces derniers valent 4 et 8 dans l’exemple. Le calcul utilise une interpolation linéaire entre rangs voisins. Les valeurs répétées sont conservées et peuvent former des paliers horizontaux. Si les deux quartiles sont égaux, la droite est masquée.

## Comment comparer deux échantillons de tailles différentes ?

Utilisez la même unité pour les deux échantillons. A figure en abscisse et B en ordonnée. Les listes sont triées séparément. À taille égale, on associe les deux minima, puis les deux valeurs suivantes, et ainsi de suite. Sinon, la liste la plus courte fixe le nombre de paires. Dans la plus longue, on interpole linéairement entre rangs successifs, du minimum à 0 % au maximum à 100 %.

Dans l’exemple, la deuxième des six paires correspond à 20 %. On obtient 3,6 pour A et 4 pour B. Le point est au-dessus de `y = x` puisque B est plus grand à cet endroit. Un décalage à peu près parallèle suggère une différence de position, une pente différente suggère un écart de dispersion. Le CSV contient toutes les paires, même si des points se superposent.

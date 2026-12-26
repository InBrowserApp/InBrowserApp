## Quand utiliser un test t apparié

Utilisez un test t apparié pour comparer deux scores d’un même élève, les relevés de deux instruments sur les mêmes objets ou les mesures de paires constituées volontairement. Chaque ligne doit correspondre à une même paire. Trier les colonnes séparément détruit cette association. Pour des groupes indépendants, utilisez le [test t à deux échantillons indépendants](../two-sample-t-test-calculator/).

Collez deux colonnes numériques sans en-tête. Chaque ligne contient la valeur avant, puis la valeur après. Si une mesure manque, vérifiez les données sources. Ne décalez jamais les valeurs restantes vers le haut pour combler un vide. Le test utilise uniquement les paires complètes.

## Exemple de scores avant et après

Dans l’exemple, le premier score passe de 68 à 72, soit une différence de +4. Les huit différences sont 4, 2, −1, 5, 3, 1, 2 et 0. L’augmentation moyenne est de 2 points, avec un intervalle de confiance à 95 % d’environ 0,33 à 3,67 points.

Le test donne `t = 2,828` avec 7 degrés de liberté et une valeur p bilatérale d’environ 0,0255. Inverser les colonnes change le signe de la différence moyenne et de la statistique t. L’intervalle devient environ −3,67 à −0,33 et la valeur p reste identique.

## Formule et interprétation

Pour chaque ligne, soustrayez la première mesure de la seconde. Soit `n` le nombre de paires, `d` la moyenne des différences et `s` leur écart-type d’échantillon. L’erreur standard est `s / √n`. Divisez la différence moyenne par cette erreur standard pour obtenir `t`. L’intervalle à 95 % s’étend de chaque côté de la moyenne d’une valeur critique de t multipliée par l’erreur standard, avec `n − 1` degrés de liberté.

Le test suppose que les paires sont indépendantes. Pour les petits échantillons, vérifiez que les **différences** suivent approximativement une distribution normale sans valeurs aberrantes marquées. Si toutes les différences sont identiques, l’erreur standard est nulle et le test ne peut pas être calculé.

Sous ces hypothèses et si la différence moyenne dans la population est nulle, la valeur p est la probabilité d’obtenir une statistique t au moins aussi éloignée de zéro dans l’un ou l’autre sens. Utilisez la variation estimée et son [intervalle de confiance](../confidence-interval-calculator/) pour juger l’ampleur et l’incertitude de l’effet. Une petite valeur p ne suffit pas à établir un lien de causalité.

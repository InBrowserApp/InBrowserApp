## Quand utiliser le test de Friedman ?

Utilisez le test de Friedman lorsque les mêmes personnes évaluent au moins trois modèles ou que les mêmes objets sont mesurés dans plusieurs conditions. Le résultat peut être une évaluation ordonnée ou une mesure numérique. Les lignes doivent être indépendantes les unes des autres. Sous l’hypothèse nulle, les étiquettes des conditions sont interchangeables dans chaque ligne.

Collez une plage rectangulaire issue d’un tableur. Gardez les conditions dans le même ordre pour chaque personne. Supprimez les en-têtes et les colonnes d’identifiants, utilisez votre séparateur décimal local et vérifiez les mesures manquantes dans la source. Un zéro compte comme mesure. Le calculateur fonctionne localement et exige des lignes complètes.

## Exemple avec des évaluations ex æquo

Chargez l’exemple pour comparer trois modèles évalués par 12 personnes. La première a attribué les notes 2, 4 et 4. La note la plus basse reçoit le rang 1. Les notes ex æquo se partagent les rangs 2 et 3 : chacune reçoit donc 2,5. Après classement séparé de chaque ligne, les rangs moyens sont 1,125, 2,083 et 2,792.

La statistique corrigée des ex æquo est Q ≈ 17,522 avec 2 degrés de liberté. La valeur p approximative est 0,000157 et le W de Kendall vaut environ 0,730. Le troisième modèle tend à recevoir des notes plus élevées. Le test global ne permet pas à lui seul de déterminer quelles paires diffèrent.

## Interpréter les résultats

- Q mesure l’écart entre les sommes des rangs et des sommes égales. La valeur p approximative provient de la queue supérieure d’une loi du khi carré dont le nombre de degrés de liberté est inférieur d’une unité au nombre de conditions.
- Le W de Kendall divise Q par le produit du nombre de lignes et des degrés de liberté. Il varie de 0 pour des sommes de rangs égales à 1 pour un accord complet sur l’ordre. Si toutes les valeurs sont ex æquo dans chaque ligne, aucun ordre ne peut être testé.
- Avec peu de lignes, peu de conditions ou beaucoup d’ex æquo, vérifiez l’approximation par un test de permutation qui mélange les étiquettes au sein des lignes. L’avertissement suit les [recommandations de SciPy sur la taille de l’échantillon](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Pour deux conditions appariées, envisagez le [test des rangs signés de Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Pour plusieurs comparaisons ultérieures, corrigez les tests multiples avec une méthode telle que celle de Holm. Pour des groupes indépendants, utilisez le [test de Kruskal–Wallis](../kruskal-wallis-test-calculator/).

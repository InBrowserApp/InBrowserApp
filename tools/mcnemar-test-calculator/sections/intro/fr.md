## Quand utiliser le test de McNemar

Utilisez ce test lorsque chaque personne ou élément présente deux résultats oui/non, par exemple les réponses à une même question avant et après un atelier. Les paires doivent être indépendantes les unes des autres. Ne retenez que les paires complètes. Les totaux séparés aux deux moments ne permettent pas de savoir combien de personnes ont changé de réponse.

Vous pouvez aussi comparer deux classificateurs sur le même jeu de test. Utilisez le premier modèle pour les lignes et le second pour les colonnes. Comptez une prédiction correcte comme oui et une erreur comme non. Une [matrice de confusion](../confusion-matrix-calculator/) distincte pour chaque modèle ne permet pas de savoir s’ils se sont trompés sur les mêmes cas.

## Saisir un tableau apparié

Collez ces deux lignes dans une case ou chargez l’exemple. La première ligne contient les personnes ayant répondu oui avant. La première colonne contient celles ayant répondu oui après.

```text
18  2
12  18
```

Sur 50 personnes, 18 ont répondu oui les deux fois et 18 non les deux fois. Deux sont passées de oui à non, et 12 de non à oui. La proportion de oui est passée de 40% à 60%, soit une hausse de 20 points de pourcentage.

## Calcul de la valeur p exacte

Soit `b` le nombre de passages de oui à non et `c` celui de non à oui. Sous l’hypothèse nulle de proportions marginales égales, les deux sens sont équiprobables parmi les paires qui ont changé. Avec `X ~ Binomial(b + c, 0.5)`, la valeur p bilatérale est `min(1, 2 × P(X ≤ min(b, c)))`.

Ici, 14 paires ont changé et le plus petit effectif est 2, ce qui donne `p ≈ 0.01294`. Ce résultat va à l’encontre de l’égalité des proportions. Il ne prouve pas que l’atelier a causé le changement. Si personne ne change, le calculateur affiche les pourcentages et laisse la valeur p vide.

Le test exact fonctionne même avec peu de paires discordantes. Un logiciel utilisant une approximation du khi carré, avec ou sans correction de continuité, peut donner un résultat différent. Pour deux groupes indépendants aux résultats binaires, utilisez le [test exact de Fisher](../fishers-exact-test-calculator/). Pour des mesures numériques appariées, envisagez le [test t apparié](../paired-t-test-calculator/).

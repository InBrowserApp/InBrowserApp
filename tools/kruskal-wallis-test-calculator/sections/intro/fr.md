## Quand utiliser le test de Kruskal–Wallis

Ce test des rangs compare des groupes indépendants selon une variable ordonnée, par exemple la satisfaction des clients de trois magasins ou les temps d’attente dans plusieurs cliniques. Il convient aux notes ordinales et aux mesures asymétriques. Chaque observation doit être indépendante. Pour des mesures répétées sur les mêmes personnes dans au moins trois conditions, envisagez plutôt le test de Friedman.

Collez un groupe par colonne depuis un tableur. Supprimez les en-têtes et utilisez le séparateur décimal de votre langue. Les groupes peuvent avoir des tailles différentes. Laissez les cellules manquantes vides à l’aide de tabulations pour que les valeurs suivantes restent dans la bonne colonne. Les espaces séparent les valeurs mais ne signalent pas une cellule manquante. Le calculateur exige au moins deux observations par colonne et fonctionne dans votre navigateur.

## Exemple avec des valeurs ex æquo

Chargez l’exemple pour comparer trois groupes de cinq notes. Le premier contient 1, 2, 2, 3 et 4. Parmi les 15 valeurs regroupées, les deux 2 occupent les rangs 2 et 3 et reçoivent donc chacun le rang 2,5. Les rangs moyens des trois groupes sont 3,4, 8,1 et 12,5.

La statistique corrigée des ex æquo est H ≈ 10,5051 avec 2 degrés de liberté. La valeur p approximative est 0,00523. Au seuil de 5 %, cela constitue un indice contre l’hypothèse nulle selon laquelle les distributions des groupes sont identiques. Un rang moyen plus élevé indique une tendance à des valeurs plus élevées.

## Interpréter H et la valeur p

H mesure l’écart entre le rang moyen de chaque groupe et le rang moyen global, pondéré par la taille du groupe. Le calculateur corrige les ex æquo et utilise la queue supérieure d’une loi du chi carré avec un degré de liberté de moins que le nombre de groupes. Si toutes les valeurs sont égales, aucune variation des rangs ne peut être testée.

- L’approximation peut être peu fiable si un groupe compte moins de cinq observations ou en présence de nombreux ex æquo. Pour les petits échantillons, envisagez un test de permutation.
- Une faible valeur p n’indique pas quelles paires diffèrent. Pour les comparaisons ultérieures, envisagez le test de Dunn avec une correction pour tests multiples, comme la méthode de Holm.
- Une différence de rangs peut refléter une différence de dispersion ou de forme. Ne l’interprétez comme un décalage des médianes que si les distributions ont des formes et dispersions similaires. Une valeur p élevée ne prouve pas l’égalité.

Pour deux groupes indépendants, le [test U de Mann–Whitney](../mann-whitney-u-test-calculator/) permet une comparaison. Pour comparer des moyennes sous les hypothèses habituelles de normalité et d’égalité des variances, utilisez l’[ANOVA à un facteur](../one-way-anova-calculator/).

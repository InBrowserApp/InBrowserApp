## Quand utiliser le test U de Mann–Whitney

Le test U de Mann–Whitney, aussi appelé test de la somme des rangs de Wilcoxon, compare deux échantillons indépendants selon l’ordre des observations. Comparez par exemple les notes de satisfaction de deux groupes de clients. Saisissez chaque réponse une fois, y compris les notes répétées. Utilisez la même échelle pour les deux groupes.

L’hypothèse nulle est que les deux groupes proviennent de la même distribution. Le test est sensible à une tendance d’un groupe à avoir des valeurs plus élevées. Interpréter une différence comme un décalage des médianes exige des formes et dispersions similaires. Une valeur p élevée ne prouve pas l’équivalence des groupes.

## Lire U et la taille d’effet

Essayez A = `5 7 8 9 10` et B = `1 2 3 4 6`. Parmi les 25 paires contenant une observation de chaque groupe, A est supérieur dans 24 cas. Le calculateur donne **U(A) = 24**, **U(B) = 1**, une valeur p bilatérale d’environ **0.01587** et une corrélation bisérielle de rang de **0.92**.

Chaque ex æquo apporte un demi-point à chaque groupe. Certaines tables ne donnent que le plus petit U. Ici, le signe de `2 × U(A) / (nA × nB) − 1` indique le sens de l’effet. Les valeurs positives indiquent des scores plus élevés dans A. Choisissez une hypothèse unilatérale avant d’examiner les résultats.

## Calcul des valeurs p

Pour un total de 40 observations au plus, le calculateur rassemble les rangs, attribue des rangs moyens aux ex æquo et compte toutes les affectations possibles aux groupes de tailles initiales. La valeur p bilatérale est le double de la plus petite probabilité de queue inclusive, plafonné à 1. D’autres logiciels peuvent traiter les ex æquo différemment.

Pour les échantillons plus grands, il utilise une approximation normale avec correction des ex æquo et correction de continuité de 0,5. Soyez prudent si un groupe est petit ou si de nombreuses observations partagent un rang. Si toutes les observations sont égales, les rangs ne varient pas.

Pour comparer des moyennes indépendantes, voir le [test t à deux échantillons](../two-sample-t-test-calculator/). Pour des mesures répétées sur les mêmes personnes, envisagez le [test t apparié](../paired-t-test-calculator/) si les différences sont approximativement normales, ou le test des rangs signés de Wilcoxon si elles sont symétriques.

## Quel est l’écart entre les groupes ?

Le d de Cohen exprime la différence entre deux moyennes en écarts-types. Utilisez-le pour comparer des groupes indépendants mesurés sur la même échelle, par exemple deux classes passant le même examen. Saisissez la taille, la moyenne et l’écart-type de chaque échantillon. Si une étude indique plutôt l’erreur standard de la moyenne, multipliez-la par la racine carrée de la taille de l’échantillon pour retrouver son écart-type dans le cas d’un échantillon aléatoire simple.

Supposons que 20 élèves du groupe A obtiennent en moyenne 85 points et 20 du groupe B, 80 points. Les deux écarts-types d’échantillon sont de 10 points. L’écart de cinq points donne `d = (85 − 80) / 10 = 0.5` et le g de Hedges vaut environ 0,4901. Inversez les groupes pour changer les deux signes sans modifier la grandeur de l’effet. Un effet positif n’est pas nécessairement souhaitable si des scores plus faibles sont préférables.

## Calcul du d de Cohen et du g de Hedges

L’écart-type combiné est la racine carrée de la moyenne pondérée des variances des échantillons. Le poids de chaque groupe est égal à sa taille moins un. Le calculateur divise la moyenne de A moins celle de B par cet écart-type. Si les deux groupes ne présentent aucune variation, il n’existe aucune échelle par laquelle diviser.

Le d de Cohen tend à surestimer la grandeur de l’effet dans la population lorsque les échantillons sont petits. Le g de Hedges multiplie d par le facteur de correction `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, où Γ est la fonction gamma et `ν = nA + nB − 2`. Les deux estimations convergent lorsque les échantillons grandissent.

## Choisir la bonne comparaison

Une échelle combinée est plus facile à interpréter lorsque les populations présentent une variabilité similaire. Évaluez l’effet par rapport aux différences pertinentes dans votre domaine. Une taille d’effet seule ne démontre pas la significativité statistique. Utilisez le [test t de Welch](../two-sample-t-test-calculator/) pour obtenir un intervalle de confiance et tester la différence des moyennes.

Pour des observations brutes, calculez d’abord l’[écart-type de l’échantillon](../standard-deviation-percentile-calculator/) de chaque groupe. Pour des scores avant et après chez les mêmes personnes, utilisez un [test t apparié](../paired-t-test-calculator/) pour évaluer les changements.

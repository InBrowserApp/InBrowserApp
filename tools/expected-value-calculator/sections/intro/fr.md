## Comment calculer l’espérance d’une loi de probabilité discrète ?

Saisissez sur chaque ligne une valeur possible et sa probabilité. Vous pouvez coller deux colonnes d’un tableur sans en-têtes ni séparateurs de milliers. Faites précéder une perte du signe moins. La probabilité `1/4` peut aussi s’écrire `0,25` ou `25%`. Pour un pourcentage, indiquez le signe %.

L’espérance mathématique **E(X) = Σ x · P(x)** correspond à la moyenne sur un grand nombre de répétitions. Multipliez chaque valeur par sa probabilité, puis additionnez les contributions. Cette moyenne ne fait pas forcément partie des valeurs possibles lors d’un seul essai.

## Exemple avec une probabilité manquante

Un marchand perd 20 les jours calmes, gagne 10 les jours ordinaires et 60 les jours de forte affluence. Saisissez ces trois lignes en remplaçant la probabilité d’une forte affluence par `?`.

```text
-20 25%
10 1/2
60 ?
```

Les probabilités connues ont pour somme 0,75. La probabilité manquante vaut donc **0,25**. Les trois contributions sont −5, 5 et 15. Le bénéfice journalier espéré est de **15**, alors que le marchand ne gagne jamais exactement 15 en une journée.

## Que mesurent la variance et l’écart type ?

La variance est la moyenne des carrés des écarts à E(X), pondérée par les probabilités. Ici, **Var(X) = 825**. Sa racine carrée, l’écart type, vaut environ **28,72** et s’exprime dans la même unité que le bénéfice. Deux choix de même espérance peuvent présenter des dispersions très différentes.

Le calculateur vérifie la somme à l’aide de fractions exactes avant d’arrondir les résultats affichés. Pour trois issues équiprobables, saisissez trois fois `1/3`. Trois fois `0,333` ne donne que 0,999. Si vous avez des coefficients ou des effectifs, utilisez le [calculateur de moyenne pondérée](../weighted-average-calculator/). Pour une loi normale, binomiale ou de Poisson, utilisez le [calculateur de lois de probabilité](../probability-distribution-calculator/).

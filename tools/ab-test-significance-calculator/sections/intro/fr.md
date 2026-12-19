## Comparer deux taux de conversion

Utilisez une ligne de données par groupe. Pour un test d’inscription, saisissez le nombre de visiteurs uniques affectés à chaque version et le nombre d’inscrits. Utilisez la même période d’observation et la même définition de conversion dans les deux groupes. Un visiteur inscrit deux fois ne compte qu’une fois.

Dans l’exemple, 100 visiteurs sur 1000 convertissent sur A et 120 sur 1000 sur B. Les taux sont de 10 % et 12 %.

- La **différence absolue** correspond à B moins A. L’augmentation est de 2 points de pourcentage.
- La **variation relative** divise la différence par A. L’augmentation est de 20 %. Lorsque A vaut zéro, ce rapport n’est pas défini, mais la différence en points reste utilisable.

## La différence est-elle statistiquement significative ?

Le test z bilatéral examine si les taux diffèrent dans un sens ou dans l’autre. Sous l’hypothèse de probabilités de conversion égales, additionnez les visiteurs convertis des deux groupes et divisez par le nombre total de visiteurs pour obtenir r. Pour des tailles de groupe nA et nB, l’erreur standard est `√(r × (1 − r) × (1/nA + 1/nB))`. Divisez la différence des proportions par cette erreur pour obtenir z.

La valeur p est la probabilité, sous cette hypothèse, d’obtenir une statistique au moins aussi extrême dans un sens ou dans l’autre. Dans l’exemple, elle vaut environ 0,153, au-dessus du seuil de 0,05. Les données n’établissent pas de différence. Cela ne prouve pas que les versions sont équivalentes. Une variation statistiquement significative peut aussi être trop faible pour justifier un déploiement.

## Quand utiliser ce test

Utilisez des groupes indépendants répartis aléatoirement et une seule comparaison prévue à l’avance. Vérifier à répétition et arrêter dès que p descend sous 0,05 augmente les faux positifs. Plusieurs variantes ou indicateurs exigent aussi des ajustements.

Cette calculatrice ne réalise pas le test z si un groupe compte moins de 10 conversions ou 10 non-conversions, observées ou attendues sous l’hypothèse de taux égaux. Pour calculer les effectifs attendus, multipliez la taille de chaque groupe par le taux combiné r et par 1−r, respectivement. Pour de faibles effectifs, envisagez le test exact de Fisher. Pour les probabilités de queue de la loi normale, consultez le [calculateur de distributions de probabilité](/fr/tools/probability-distribution-calculator/).

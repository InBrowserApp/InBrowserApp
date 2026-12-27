## Combien de visiteurs faut-il pour un test A/B ?

Utilisez un taux de conversion récent pour A. Pour B, saisissez le taux correspondant au plus petit changement que vous souhaitez détecter. Si 10 % des visiteurs s’inscrivent et qu’une hausse relative de 20 % justifierait un déploiement, saisissez 10 et 12. L’effet minimal détectable (MDE) est de **2 points de pourcentage**. Une cible inférieure est également possible.

Avec un seuil de 5 % et une puissance de 80 %, cet exemple nécessite environ **3 841 visiteurs par variante**, soit 7 682 au total. Avec 1 000 nouveaux visiteurs admissibles par jour pour les deux variantes, prévoyez au moins 8 jours de recrutement. Ne comptez chaque visiteur qu’une fois. Laissez le trafic quotidien vide si vous souhaitez seulement la taille de l’échantillon.

## Que signifient puissance et signification ?

Avec une puissance de 80 %, environ 80 tests comparables sur 100 détecteraient une différence si les taux réels correspondaient aux deux valeurs saisies. Un seuil de signification de 5 % correspond à environ 5 faux positifs sur 100 tests lorsque les taux sont égaux. Augmenter la puissance, abaisser le seuil ou chercher un changement plus faible nécessite davantage de trafic.

L’estimation suppose un résultat binaire par visiteur indépendant, une attribution aléatoire à parts égales et une taille d’échantillon fixe. Laissez aux visiteurs le temps de convertir après leur inclusion et tenez compte des variations hebdomadaires du trafic. Vérifier les résultats à répétition et arrêter au premier petit p augmente le taux de faux positifs. Après avoir recueilli les observations prévues, utilisez le [calculateur de signification des tests A/B](../ab-test-significance-calculator/).

## Formule de taille d’échantillon pour deux proportions

Soient `a` et `b` les deux taux sous forme de proportions et `m = (a + b) / 2`. Pour chaque variante, arrondissez l’expression suivante au nombre entier de visiteurs supérieur.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Les quantiles de la loi normale standard sont pris à `1 − α/2` pour z₁ et à la puissance souhaitée pour z₂. Cette approximation normale bilatérale ne comporte pas de correction de continuité. Si un groupe prévoit moins de 10 conversions ou non-conversions, l’estimation n’est pas affichée. Pour la précision d’une proportion unique issue d’une enquête, utilisez le [calculateur de taille d’échantillon pour enquête](../survey-sample-size-calculator/).

## Calculer un intervalle de confiance pour une moyenne

Pour des mesures indépendantes avec un écart-type de population inconnu, saisissez la taille de l’échantillon, sa moyenne et son écart-type **d’échantillon** (calculé avec `n − 1`). Si vous avez les valeurs individuelles, utilisez d’abord la [calculatrice d’écart-type](../standard-deviation-percentile-calculator/).

Supposons que 25 livraisons aient pris en moyenne 40 minutes avec un écart-type d’échantillon de 5 minutes. L’erreur standard est `5 / √25 = 1` minute. À 95 % de confiance avec 24 degrés de liberté, la valeur critique t est d’environ 2,064. En ajoutant et soustrayant la marge d’erreur, on obtient **37,94 à 42,06 minutes** pour la moyenne de population. Les livraisons individuelles peuvent prendre bien plus longtemps. Pour les petits échantillons, la méthode t suppose une population approximativement normale. Une forte asymétrie ou des valeurs aberrantes peuvent fausser le résultat.

## Estimer une proportion à partir de décomptes

Si 60 répondants sur 100 ont répondu oui, saisissez 100 et 60. La proportion observée est de 60 % et l’intervalle de score de Wilson à 95 % est approximativement **50,20 % à 69,06 %**. Utilisez des observations indépendantes avec deux issues possibles et une probabilité de succès commune.

Les limites de Wilson restent entre 0 % et 100 %, même pour de petits décomptes. Avec zéro succès en 10 essais, la limite supérieure à 95 % reste d’environ 27,75 %. Un intervalle symétrique simple fondé sur la proportion observée aurait ici une largeur nulle.

## Que signifie une confiance de 95 % ?

Sur de nombreux échantillons aléatoires comparables, environ 95 % des intervalles calculés ainsi contiendraient la vraie valeur de population sous les hypothèses du modèle. La couverture réelle peut varier, surtout pour les décomptes discrets. Le pourcentage décrit la méthode. Il n’indique pas la fraction d’observations dans l’intervalle.

Augmenter la confiance élargit l’intervalle pour les mêmes données. Des échantillons plus grands le réduisent généralement, mais ne corrigent pas le biais de sélection. Pour préparer une enquête avec une marge d’erreur visée, utilisez la [calculatrice de taille d’échantillon](../survey-sample-size-calculator/).

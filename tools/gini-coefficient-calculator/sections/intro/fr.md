## Comment calculer le coefficient de Gini à partir d’une liste ?

Saisissez chaque observation positive ou nulle une fois, y compris les zéros. Si votre tableur regroupe déjà les valeurs identiques, choisissez « Valeurs et effectifs ». La ligne `10;2` représente deux observations de valeur 10 chacune. Un effectif de 0 n’ajoute aucune observation. La première colonne contient la valeur individuelle et non le total du groupe.

Les cinq valeurs 0, 10, 10, 20 et 60 ont pour somme 100. Sur une échelle de 0 à 1, le **coefficient de Gini vaut 0,52**. Sur une échelle de 0 à 100, l’indice de Gini vaut 52. Multiplier toutes les valeurs par un même facteur positif laisse ces deux résultats inchangés.

## Comment lire la courbe de Lorenz et les parts par tranche de 10 % ?

L’axe horizontal indique la part cumulée des observations classées par valeur croissante. L’axe vertical donne leur part du total. Dans l’exemple, les 40 % d’observations les plus faibles représentent 10 % du total et les 20 % les plus élevées en représentent 60 %. Plus la courbe s’écarte de la diagonale vers le bas, plus la concentration est forte.

Les déciles délimitent dix groupes de même effectif. Avec cinq observations, le seuil des 50 % coupe la troisième en deux. La moitié inférieure représente donc **15 %** du total, en comptant la moitié de la troisième valeur. Le CSV contient les coordonnées de la courbe pour chaque valeur distincte, en partant de l’origine.

## Pourquoi le coefficient de Gini reste-t-il inférieur à 1 si une personne possède tout ?

Le calculateur applique la formule pour la population entière. Il retranche de 1 le double de l’aire sous la courbe de Lorenz. Pour n observations de même poids, le maximum vaut `(n − 1) / n`. Avec cinq observations, quatre zéros et une valeur positive donnent 0,8. Aucune correction pour les petits échantillons n’est appliquée.

Des valeurs positives identiques donnent 0. Si toutes les valeurs sont nulles, les parts sont indéfinies. Le calcul exclut les valeurs négatives. Ajouter une constante à toutes les valeurs pour les rendre positives modifie le résultat. Pour comparer des revenus, gardez la même période, la même population et la même définition du revenu.

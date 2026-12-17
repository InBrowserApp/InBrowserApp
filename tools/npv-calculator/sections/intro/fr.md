## Calculer la valeur actuelle nette

Saisissez la somme versée aujourd’hui comme un investissement initial positif. En l’absence de dépense initiale, indiquez zéro. Collez les flux nets de trésorerie dans l’ordre chronologique, un par ligne. Les encaissements et décaissements ont lieu à la fin de périodes de même durée. Inscrivez les dépenses avec un signe moins et gardez une ligne avec `0` pour chaque période sans flux. Utilisez la même devise pour tous les montants.

Le taux d’actualisation doit correspondre à la durée de la période. Utilisez un taux annuel pour des flux annuels ou un taux mensuel pour des flux mensuels. Si chaque ligne représente une année, saisissez par exemple `10` pour appliquer un taux annuel de 10 %.

## Formule et exemple de calcul de la VAN

Divisez chaque flux futur par `(1 + r)^t`, où `r` désigne le taux d’actualisation sous forme décimale et `t` le numéro de la période. Additionnez les valeurs actuelles, puis soustrayez l’investissement initial. La période 0 ne fait l’objet d’aucune actualisation. Le calculateur affiche les montants arrondis à deux décimales et utilise les valeurs non arrondies pour calculer le total.

Supposons qu’une machine coûte 10 000 aujourd’hui et rapporte successivement 3 000, 4 200 et 6 800 au cours des trois années suivantes. Au taux de 10 %, ces flux valent aujourd’hui 11 307,29. Une fois le prix d’achat déduit, la VAN est de **1 307,29**. Dans la version anglaise d’Excel, la formule équivalente est `=NPV(10%,3000,4200,6800)-10000`. En français, la fonction s’appelle VAN. Soustrayez le coût initial en dehors de la fonction.

## Interpréter le résultat

Une VAN positive signifie qu’au taux choisi, la valeur actuelle des flux prévus dépasse le coût initial. Une VAN négative indique que ces flux ne suffisent pas à le couvrir. Essayez un taux plus élevé ou des recettes plus faibles pour mesurer la sensibilité du résultat à vos hypothèses.

Pour des paiements à intervalles irréguliers, utilisez la fonction VAN.PAIEMENTS d’Excel (XNPV en anglais). Pour estimer l’évolution d’un capital avec des versements réguliers, utilisez le [calculateur d’intérêts composés](/fr/tools/compound-interest-calculator/).

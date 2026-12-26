## Calculer le taux d’un prêt à partir de la mensualité

Un vendeur peut annoncer une mensualité sans préciser le taux. Saisissez le montant financé après apport, la part de chaque mensualité consacrée au capital et aux intérêts, puis le nombre de paiements. Pour quatre ans, indiquez 48 mois.

Par exemple, emprunter 8 000 et payer 200 par mois pendant 48 mois revient à rembourser 9 600, dont 1 600 d’intérêts. Le taux mensuel estimé est de 0,7701 %, le taux annuel nominal de 9,2418 % et le taux annuel effectif de 9,6435 %. Diviser les intérêts totaux par le montant initial puis par quatre donne seulement 5 %, car ce calcul ignore la baisse du capital restant dû.

## Fonctionnement du calculateur

Le calculateur détermine le taux mensuel `r` pour lequel la valeur actuelle des paiements est égale au montant emprunté. Pour une mensualité `M` et `n` mois, l’équation est `P = M × (1 − (1 + r)^(-n)) / r`, où `P` est le montant emprunté. Si la somme des paiements est exactement égale au capital, le taux est nul.

Le taux annuel nominal est `12 × r`. Le taux annuel effectif est `(1 + r)^12 − 1` et tient compte de la capitalisation mensuelle. Pour l’exemple ci-dessus, la formule de tableur en anglais `=RATE(48,-200,8000)` donne le taux mensuel.

## Pourquoi le prêteur peut-il afficher un taux différent ?

Cette estimation suppose un taux fixe et des mensualités égales commençant un mois après l’emprunt. Arrondir une mensualité au centime peut modifier légèrement le résultat. Une dernière échéance plus élevée, une première échéance immédiate ou une pause de paiement modifie le calcul. Si le total des paiements est inférieur au montant emprunté, aucun taux positif ou nul ne correspond à cet échéancier.

Le taux annuel effectif global (TAEG) communiqué peut inclure d’autres coûts selon les règles locales. Utilisez le [comparateur de prêts](../loan-comparison-calculator/) pour comparer les frais initiaux ou le [calculateur d’amortissement](../loan-amortization-calculator/) pour voir la diminution mensuelle du solde.

## Calculer le taux de rentabilité interne

Saisissez l’investissement initial comme montant positif. Le calculateur le traite comme une sortie à la date zéro. Collez les flux de trésorerie nets suivants dans l’ordre, un montant par ligne et dans la même devise. Utilisez un signe moins pour une dépense supplémentaire et `0` pour une période sans paiement. Supprimer un zéro avance les paiements suivants et modifie le rendement.

Chaque ligne représente la fin d’une période de durée égale. Des paiements annuels donnent un TRI annuel et des paiements mensuels un TRI mensuel. Pour annualiser un taux mensuel, utilisez `(1 + r)^12 − 1`, où r est le taux mensuel sous forme décimale. Pour des dates irrégulières, utilisez la fonction TRI.PAIEMENTS d’un tableur.

## Formule et exemple de TRI

Le TRI est le taux d’actualisation qui annule la valeur actuelle nette. Pour un investissement de 1 000 suivi de recettes annuelles de 300, 400 et 528, le TRI annuel est de **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Les recettes totalisent 1 228, soit un gain non actualisé de 228. Dans Excel, placez `-1000`, `300`, `400` et `528` dans les cellules A1 à A4 et utilisez `=TRI(A1:A4)`. Un résultat négatif est possible. Investir 1 000 et ne recevoir que 900 un an plus tard donne −10%.

## Quand le TRI est-il unique ?

Ce calculateur accepte un seul changement de signe, des sorties aux entrées, sans compter les zéros. D’autres changements peuvent donner plusieurs TRI. Par exemple, les flux `-100, 230, -132` ont deux taux, 10% et 20%. Utilisez le [calculateur de VAN](/fr/tools/npv-calculator/) pour comparer des projets à un taux d’actualisation choisi, surtout si leurs tailles diffèrent.

Si vous ne disposez que des valeurs initiale et finale sans paiements intermédiaires, essayez le [calculateur de taux de croissance annuel composé](/fr/tools/cagr-calculator/).

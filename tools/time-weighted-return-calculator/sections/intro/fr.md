## Comment calculer le rendement pondéré dans le temps ?

Le rendement pondéré dans le temps (TWR ou TWRR) mesure la performance du portefeuille en neutralisant l’effet des versements et des retraits. Découpez la période de placement à chaque flux externe. Pour chaque intervalle, divisez la valeur juste avant le flux par la valeur initiale. Multipliez les facteurs de croissance obtenus et soustrayez 1. Cette méthode s’appelle le chaînage géométrique.

Saisissez le solde initial séparément. Collez deux colonnes dans l’ordre chronologique, sans en-tête ni séparateur de milliers. La première indique la valeur du portefeuille **juste avant** le mouvement de fonds. La seconde indique le montant versé ou retiré. Un versement augmente la valeur initiale de l’intervalle suivant et un retrait la réduit. Incluez la dernière valorisation avec un flux de 0 si aucun mouvement n’a lieu à la fin.

## Exemple avec un versement et un retrait

Partez de **1 000** et saisissez les lignes suivantes dans une seule devise.

```text
1100 900
1900 -400
1650 0
```

- Le portefeuille passe à 1 100, soit un rendement de 10 %. Un versement de 900 porte le solde à 2 000.
- Sa valeur retombe à 1 900, soit un rendement de −5 %. Après un retrait de 400, il reste 1 500.
- La valeur finale atteint 1 650, soit un rendement de 10 % sur le dernier intervalle.

Le rendement cumulé vaut `1,10 × 0,95 × 1,10 − 1 = 14,95 %`. Le gain en unités monétaires vaut `1650 − 1000 − (900 − 400) = 150`. Le calculateur multiplie les facteurs avant d’arrondir.

## Quel rendement comparer ?

Comparez le TWR à un indice de référence sur les mêmes dates, en traitant les frais et les dividendes de la même façon. Les dividendes réinvestis et les transactions au sein du compte sont des mouvements internes. Si une distribution sort du compte, enregistrez-la comme un retrait et incluez son montant dans la valorisation juste avant le paiement.

Le résultat couvre toute la période et n’est pas annualisé. Si vous disposez uniquement des dates et des montants des flux ainsi que de la valeur finale, utilisez le [calculateur XIRR](/fr/tools/xirr-calculator/) pour obtenir un rendement annualisé pondéré par les capitaux. Les relevés mensuels ne suffisent pas à déterminer le TWR exact si des flux interviennent entre deux valorisations. En l’absence de flux externes, le [calculateur de CAGR](/fr/tools/cagr-calculator/) permet d’annualiser la croissance entre deux valeurs.

## Calculer le rendement avec TRI.PAIEMENTS à partir des dates des flux

TRI.PAIEMENTS (XIRR) mesure le rendement annualisé pondéré par les capitaux investis. Le montant et la date de chaque mouvement comptent. Un apport effectué en juillet a moins de temps pour produire un rendement qu’un apport de janvier.

Collez deux colonnes sans en-tête, avec la date puis le montant dans une seule devise. Saisissez les achats et les frais en négatif, les retraits et les distributions en positif. Si vous détenez encore le placement, ajoutez sa valeur de marché en positif à la date d’évaluation. Omettez les dividendes réinvestis qui ne sont jamais sortis du compte.

## Exemple avec un apport supplémentaire

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Vous avez investi 1 500 pour une valeur finale de 1 650. Le gain de 150 représente 10 % du montant investi. Le rendement annualisé atteint environ **12,0487 %** car le second apport est resté investi seulement 184 jours. Dans Excel en français, avec les dates en A1:A3 et les montants en B1:B3, utilisez `=TRI.PAIEMENTS(B1:B3;A1:A3)`. Dans Google Sheets, le séparateur dépend des paramètres régionaux.

## Comment les dates influencent le résultat

XIRR cherche le taux annuel `r` qui annule la somme des termes `montant / (1 + r)^(jours / 365)`. Les jours sont comptés depuis le premier flux. Le 29 février compte aussi et le diviseur reste 365. Une durée de placement très courte peut donner un taux annualisé très élevé.

Les lignes sont classées par date. Les totaux incluent chaque mouvement. Le taux et le nombre de jours écoulés reposent sur les soldes journaliers non nuls. Le calculateur accepte des apports nets suivis d’encaissements nets. Une alternance de signes peut donner plusieurs taux ou aucune solution.

Pour des flux à intervalles réguliers, utilisez le [calculateur de TRI](/tools/irr-calculator/). Si vous connaissez uniquement les valeurs initiale et finale, essayez le [calculateur de taux de croissance annuel composé](/tools/cagr-calculator/). Tous les calculs se font dans votre navigateur.

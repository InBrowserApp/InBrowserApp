## Combien d’actions pour un budget de risque donné ?

Supposons que vous disposiez de 10 000 en liquidités et souhaitiez modéliser une perte maximale de 1 % de cette somme sur un achat. Votre budget de risque est donc de 100. Acheter à 50 et vendre à un stop de 47 coûterait 3 par action.

Divisez 100 par 3 et arrondissez à l’entier inférieur : **33 actions**. L’achat coûterait **1 650**. Une vente à 47 entraînerait une perte de **99**. Acheter une action de plus porterait la perte à 102, au-delà du budget.

## Quand les liquidités disponibles limitent la taille de la position

- **Budget de risque** = liquidités disponibles × pourcentage de risque ÷ 100.
- **Risque par action** = prix d’entrée − prix du stop loss.
- **Actions entières** = le plus petit résultat entre budget de risque ÷ risque par action et liquidités disponibles ÷ prix d’entrée, arrondi à l’entier inférieur.

Déplacez le stop de l’exemple à 49,90. Un écart de 0,10 par action permettrait d’acheter 1 000 actions selon le budget de risque, mais 10 000 ne permettent d’acheter que **200 actions** à 50. La perte estimée au stop est alors de 20. Un résultat nul signifie qu’une seule action dépasse au moins l’une des limites.

## La perte peut-elle dépasser l’estimation ?

Oui. Un ordre stop peut être exécuté sous le prix de déclenchement, surtout si une action ouvre en forte baisse. Le calcul suppose un achat au comptant d’actions entières, une vente au prix du stop et l’absence de frais. Il exclut les emprunts, les ventes à découvert et les tailles minimales de lot. Le pourcentage de l’exemple illustre le calcul.

Utilisez le [calculateur de gain sur actions](/tools/stock-profit-calculator/) pour comparer les prix de vente réels et inclure les frais, ou le [calculateur de ROI](/tools/roi-calculator/) pour inclure les dividendes.

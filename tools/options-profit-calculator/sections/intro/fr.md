## Calculer le profit d’une option à l’échéance

Choisissez un call ou un put et indiquez si vous l’avez acheté ou vendu pour ouvrir une position. Saisissez le prix d’exercice, la prime par action et un cours possible à l’échéance dans la même monnaie. Vérifiez la taille du contrat auprès de votre courtier. Une option standard sur action américaine couvre généralement 100 actions. Utilisez ce calculateur uniquement si le nombre d’actions livrées correspond aux multiplicateurs du prix d’exercice et de la prime. Il exclut les contrats ajustés non standard.

Par exemple, achetez un call au prix d’exercice de 100 avec une prime de 4 par action. Avec 100 actions par contrat, vous payez **400**. Si l’action termine à 110, le call vaut 10 par action. Après la prime, votre profit est de **600**. À 102, le call a encore une valeur, mais vous perdez **200**. Le cours au seuil de rentabilité est de **104**.

## Formules de résultat des calls et puts

Soit `S` le cours à l’échéance, `K` le prix d’exercice et `P` la prime par action. Multipliez le résultat par action par le nombre de contrats et le nombre d’actions par contrat.

- **Call acheté** : profit par action `max(S − K, 0) − P`. Seuil de rentabilité : `K + P`.
- **Put acheté** : profit par action `max(K − S, 0) − P`. Seuil de rentabilité : `K − P`. Si la prime dépasse le prix d’exercice, aucun cours positif ou nul ne permet d’atteindre le seuil de rentabilité.
- **Positions vendeuses** : le signe du profit de l’acheteur est inversé. Le vendeur reçoit la prime et s’engage à livrer ou acheter les actions en cas d’assignation.

## Quelles sont les limites du gain ou de la perte ?

Un acheteur peut perdre toute la prime. Une action peut tomber à zéro, ce qui limite le gain de l’acheteur d’un put et la perte de son vendeur. Le cours d’une action n’a pas de plafond fixe : la perte potentielle du vendeur d’un call non couvert est donc illimitée. Le graphique affiche une plage finie de cours.

Le calcul suppose une seule position sur option conservée jusqu’à l’échéance. Il exclut le financement, les frais de transaction, les impôts et les actions détenues en compensation. Avant l’échéance, le temps restant et la volatilité influent aussi sur le prix de l’option. Pour une position distincte en actions, utilisez le [calculateur de profit sur actions](../stock-profit-calculator/). Pour rapporter un gain au montant investi, essayez le [calculateur de ROI](../roi-calculator/).

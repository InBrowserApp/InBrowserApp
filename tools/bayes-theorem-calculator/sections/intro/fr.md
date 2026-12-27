## Quelle est la probabilité d’un défaut réel après une alerte ?

Supposons que 1 % des pièces soient défectueuses. Un scanner signale 90 % des pièces défectueuses et 5 % des pièces conformes. Sur 10 000 pièces, on attend 90 alertes justifiées parmi les 100 pièces défectueuses et 495 fausses alertes parmi les 9 900 pièces conformes. Seules 90 des 585 pièces signalées sont défectueuses, soit environ 15,38 %. Même un faible taux de faux positifs compte lorsque les pièces conformes sont beaucoup plus nombreuses.

## Saisir les trois probabilités

Utilisez le taux de base dans la population testée comme probabilité a priori. Le taux de vrais positifs est aussi appelé sensibilité. Si vous connaissez la spécificité, soustrayez-la de 100 % pour obtenir le taux de faux positifs. Par exemple, une spécificité de 95 % signifie 5 % de faux positifs parmi les pièces conformes.

## Théorème de Bayes

Soit `A` un défaut et `B` une alerte. La probabilité d’une alerte est `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Divisez la probabilité conjointe d’un défaut et d’une alerte par ce total pour obtenir la probabilité a posteriori, `P(A|B) = P(A) × P(B|A) / P(B)`.

Si une alerte est impossible, la probabilité a posteriori n’est pas définie. Les nombres attendus peuvent être fractionnaires. Pour estimer la probabilité d’un nombre donné d’alertes lors de contrôles indépendants ayant la même probabilité d’alerte, utilisez l’option binomiale du [calculateur de distributions de probabilité](../probability-distribution-calculator/).

## Quel stock de sécurité conserver ?

Le stock de sécurité est une réserve pour un article si la demande augmente ou si la livraison prend plus de temps. Utilisez partout les mêmes unités et la même base de temps pour la demande et le délai, par exemple des jours calendaires. Incluez les jours sans demande. Les ventes pendant une rupture peuvent sous-estimer la demande réelle.

## Méthode du maximum et de la moyenne

Soustrayez la demande prévue pendant le délai de la quantité nécessaire si la demande quotidienne maximale persistait pendant le délai le plus long.

`Stock de sécurité = demande quotidienne maximale × délai maximal − demande quotidienne moyenne × délai moyen`

Exemple : un magasin vend en moyenne 40 unités par jour, avec un maximum de 60. Les livraisons prennent 9 jours en moyenne et jusqu’à 12 jours. La réserve est de `60 × 12 − 40 × 9 = 360` unités. En ajoutant 360 unités de demande prévue, le point de commande est de 720. Cette méthode peut surestimer la réserve si les maxima coïncident rarement. Elle ne garantit pas un taux de service.

## Stock de sécurité selon le taux de service

Un taux de service par cycle de 95 % vise environ 95 cycles de réapprovisionnement sur 100 sans rupture. Le taux de remplissage mesure plutôt la part des unités fournies immédiatement. Le calculateur utilise une approximation normale unilatérale.

`Stock de sécurité = z × √(L × σD² + D² × σL²)`

`D` est la demande quotidienne moyenne et `L` le délai moyen en jours. Utilisez le [calculateur d’écart type](../standard-deviation-percentile-calculator/) sur la demande quotidienne pour `σD` et sur les délais de livraison pour `σL`. Avec un délai fixe de 9 jours, un écart type quotidien de 8 et une cible de 95 %, la réserve est d’environ `1.645 × 8 × √9`, arrondie à 40 unités.

Le modèle suppose des demandes quotidiennes indépendantes avec des moyennes stables et un délai indépendant de la demande. Vérifiez le résultat avec les ruptures réelles, surtout pour les articles saisonniers ou rarement vendus. En suivi continu, comparez votre position de stock au [point de commande](../reorder-point-calculator/). Pour choisir la quantité à commander, utilisez le [calculateur EOQ](../eoq-calculator/).

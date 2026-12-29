## Que mesure le ratio de Sharpe ?

Le ratio de Sharpe indique le rendement obtenu au-delà d’une solution sans risque par unité de volatilité. Comparez les fonds sur les mêmes dates, dans la même devise et avec la même référence sans risque. Si les deux ratios sont positifs, le plus élevé indique davantage de rendement excédentaire par unité de risque.

## Le calculer à partir de données annuelles

Soustrayez le taux annuel sans risque du rendement annuel moyen arithmétique, puis divisez par l’écart-type annuel des rendements. Pour un fonds dont le rendement moyen est de 12 %, la volatilité de 15 % et le taux sans risque de 3 %, le ratio est `(12 − 3) / 15 = 0.60`. Le résultat est sans unité. Le [taux de croissance annuel composé](../cagr-calculator/) mesure la croissance composée et peut différer de la moyenne arithmétique.

## Le calculer à partir de rendements mensuels

Collez les rendements en pourcentage de mois consécutifs, un par ligne. Traitez dividendes et frais de façon uniforme. Saisissez 0 pour un mois sans variation. Les lignes vides sont ignorées, vérifiez donc le nombre de mois. Pour un taux sans risque annuel effectif r en décimal, le taux mensuel vaut `(1 + r)^(1/12) − 1`.

Soustrayez ce taux de la moyenne arithmétique et divisez par l’écart-type de l’échantillon (variance calculée avec n − 1 au dénominateur). Si les rendements mensuels sont indépendants et leur distribution stable, multipliez par √12 pour estimer le ratio annualisé.

Avec 1 %, −1 % et 3 %, la moyenne vaut 1 % et l’écart-type de l’échantillon 2 %. À taux sans risque nul, le ratio annualisé vaut environ **1,7321**. Trois mois illustrent le calcul mais donnent une estimation très incertaine.

## Le ratio de Sharpe peut-il être négatif ?

Oui. Un ratio négatif signifie que l’investissement a rapporté moins que la référence sans risque. À rendement excédentaire négatif égal, une volatilité plus élevée rapproche le ratio de zéro : comparez séparément les rendements et les risques sous-jacents. Si la volatilité est nulle, le ratio est indéfini. Pour mesurer votre rendement avec des versements et des retraits à différentes dates, utilisez le [calculateur XIRR](../xirr-calculator/).

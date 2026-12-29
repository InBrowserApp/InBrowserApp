## Que mesure le ratio de Sharpe ?

Le ratio de Sharpe indique le rendement obtenu au-delà d’une solution sans risque par unité de volatilité. Comparez les fonds sur les mêmes dates, dans la même devise et avec la même référence sans risque. Si les deux ratios sont positifs, le plus élevé indique davantage de rendement excédentaire par unité de risque.

## Le calculer à partir de données annuelles

Soustrayez le taux annuel sans risque du rendement annuel moyen arithmétique, puis divisez par l’écart-type annuel des rendements. Pour un fonds dont le rendement moyen est de 12 %, la volatilité de 15 % et le taux sans risque de 3 %, le ratio est `(12 − 3) / 15 = 0.60`. Le résultat est sans unité. Le [taux de croissance annuel composé](../cagr-calculator/) mesure la croissance composée et peut différer de la moyenne arithmétique.

## Le calculer à partir de rendements mensuels

Collez une colonne de rendements mensuels consécutifs en pourcentage, y compris les pertes et les mois sans rendement. Utilisez les rendements totaux avec distributions réinvesties, et non les prix ou les soldes. Les lignes vides sont ignorées : vérifiez donc qu’aucun mois ne manque. Tous les calculs sont effectués dans votre navigateur.

Le calculateur convertit un taux annuel effectif sans risque constant en taux mensuel équivalent en prenant la racine douzième de un plus le taux décimal, puis en soustrayant un. Il soustrait ce taux mensuel du rendement mensuel moyen, divise par l’écart-type de l’échantillon (avec `n − 1`) et multiplie par `√12` pour annualiser.

Avec des rendements mensuels de 3 %, −1 % et 1 % et un taux sans risque nul, la moyenne est de 1 % et l’écart-type de l’échantillon de 2 %. Le ratio annualisé est d’environ 1,732. Trois mois illustrent le calcul, mais donnent une estimation très incertaine. La mise à l’échelle par racine carrée suppose des rendements mensuels non corrélés et une variance stable.

## Le ratio de Sharpe peut-il être négatif ?

Oui. Un ratio négatif signifie que l’investissement a rapporté moins que la référence sans risque. À rendement excédentaire négatif égal, une volatilité plus élevée rapproche le ratio de zéro : comparez séparément les rendements et les risques sous-jacents. Si la volatilité est nulle, le ratio est indéfini. Pour mesurer votre rendement avec des versements et des retraits à différentes dates, utilisez le [calculateur XIRR](../xirr-calculator/).

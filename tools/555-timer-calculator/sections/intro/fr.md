## Quel mode du NE555 choisir ?

Choisissez le mode **astable** pour faire clignoter une LED ou produire un son périodique. Le mode **monostable** délivre une seule impulsion par déclenchement. Saisissez les résistances et la capacité avec leurs unités. Le graphique représente le signal idéal sur la broche 3. Le rapport cyclique indique le pourcentage de la période pendant lequel la sortie reste à l’état haut.

## Fréquence et rapport cyclique en mode astable

RA relie le positif de l’alimentation à la broche de décharge 7. RB relie la broche 7 aux broches 2 et 6 réunies. Le condensateur relie ce point à la masse. Il se charge à travers les deux résistances entre un tiers et deux tiers de la tension d’alimentation, puis se décharge à travers RB.

Avec les résistances en ohms et la capacité en farads, la durée à l’état haut vaut `ln(2) × (RA + RB) × C` secondes et celle à l’état bas `ln(2) × RB × C` secondes. Leur somme donne la période. La fréquence est l’inverse de la période. Le rapport cyclique est la durée à l’état haut divisée par la période.

Avec 10 kΩ, 47 kΩ et 10 µF, la sortie reste environ 395,1 ms à l’état haut et 325,8 ms à l’état bas. La fréquence atteint **1,387 Hz** et le rapport cyclique **54,81 %**. Pour des résistances positives, la charge dure plus longtemps que la décharge. Le rapport cyclique dépasse donc toujours 50 %.

## Largeur d’impulsion en mode monostable

Reliez les broches 6 et 7, puis raccordez ce point au positif par la résistance et à la masse par le condensateur. Une brève impulsion basse sur la broche 2 déclenche la charge de zéro aux deux tiers de la tension d’alimentation. L’impulsion de sortie dure `ln(3) × R × C`, soit environ `1,1 × R × C`. Avec 10 kΩ et 10 µF, elle dure près de **109,86 ms**.

Ce modèle suppose des seuils idéaux et le montage classique sans diodes d’aiguillage. Les tolérances, les courants de fuite et les retards de commutation modifient les durées réelles. Consultez la fiche technique du composant. Pour approfondir, [étudiez la tension du condensateur](../rc-time-constant-calculator/) ou [calculez la résistance série d’une LED](../led-resistor-calculator/).

## Dans quelle mesure l’évaporation peut-elle refroidir l’air ?

La température ordinaire de l’air est la **température de bulbe sec**. L’évaporation de l’eau dans un air non saturé absorbe de la chaleur. La température humide thermodynamique estime le point où ce refroidissement s’arrête si l’air devient saturé sans échange de chaleur avec son environnement.

À **30 °C, 50 % d’humidité relative et 1 013,25 hPa**, la température humide est d’environ **22,0 °C (71,6 °F)**. L’écart de 8,0 °C, appelé dépression humide, indique une limite idéale du refroidissement évaporatif direct. Les appareils réels refroidissent généralement moins. À 100 % d’humidité relative, les températures coïncident.

## Quelle pression saisir ?

Utilisez la pression à la station sur le lieu de mesure. Les applications météo affichent souvent une pression ramenée au niveau de la mer, trop élevée en altitude. Un millibar équivaut à un hectopascal (hPa). Multipliez les kilopascals par 10 pour obtenir des hPa. Aux mêmes 30 °C et 50 % d’humidité, une pression de 850 hPa abaisse l’estimation à environ 21,6 °C.

## Comment fonctionne le calcul

Le calculateur utilise les équations psychrométriques de l’ASHRAE. L’humidité relative exprimée en fraction multipliée par la pression de vapeur saturante donne la pression de vapeur `e`. Avec la pression totale `P` dans la même unité, le rapport d’humidité est `W = 0.621945 × e / (P − e)` en kilogrammes de vapeur d’eau par kilogramme d’air sec. L’affichage utilise des grammes par kilogramme.

Pour la température `T` en °C, l’enthalpie de l’air humide est `1.006T + W(2501 + 1.86T)` en kJ par kilogramme d’air sec. Le calcul réduit l’intervalle de température jusqu’à ce que le bilan énergétique à saturation corresponde au rapport d’humidité saisi. Sous zéro, il utilise de la glace pour la surface humide. Si la glace et l’eau donnent toutes deux une solution près du point de congélation, le calculateur retient le résultat pour l’eau liquide. Une mèche liquide peut donner une autre valeur près du point de congélation.

## Température humide, point de rosée et stress thermique

Le [point de rosée](/fr/tools/dew-point-calculator/) est la température à laquelle l’air refroidi sans ajout d’humidité atteint la saturation. L’[indice de chaleur](/fr/tools/heat-index-calculator/) estime la chaleur ressentie dans l’air humide à l’ombre. L’évaluation du stress thermique par WBGT exige d’autres mesures, notamment du rayonnement thermique. Ce calcul ne détermine pas une durée d’exposition sans danger.

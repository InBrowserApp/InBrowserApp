## Quelle quantité de vapeur d’eau contient l’air ?

À **20 °C (68 °F) et 50% d’humidité relative**, chaque mètre cube d’air contient environ **8,62 g** de vapeur d’eau. À 30 °C et à la même humidité relative, il en contient environ **15,14 g**. Le pourcentage seul n’indique pas la quantité d’humidité présente.

Saisissez température et humidité relative mesurées au même endroit et au même moment. L’humidité absolue est la masse de vapeur d’eau par volume d’air, en g/m³. L’humidité relative compare la pression réelle de vapeur à la pression de saturation à cette température.

## Estimer la variation pour une pièce

Pour une pièce rectangulaire, multipliez longueur, largeur et hauteur sous plafond. Une pièce de 5 × 4 × 2,5 m a un volume de **50 m³**. À 20 °C et 50% d’humidité relative, son air contient environ **431,20 g** de vapeur d’eau. Pour atteindre 30% à la même température, environ **172,48 g** doivent quitter l’air.

Le calculateur utilise les densités non arrondies avant multiplication par le volume. Il suppose des conditions uniformes dans un espace fermé. Les échanges d’air, occupants et humidité stockée dans les meubles ou murs influencent les pièces réelles. Il s’agit d’une variation ponctuelle, pas d’un débit horaire d’humidificateur ou de déshumidificateur. Utilisez le [calculateur de renouvellements d’air par heure](../air-changes-per-hour-calculator/) pour vérifier la ventilation.

## Formule de l’humidité absolue

Pour une température T en °C, l’approximation de Magnus donne la pression de saturation sur l’eau liquide en pascals. Sous le point de congélation, la saturation sur la glace diffère.

- `es = 610.94 × exp(17.625 × T / (243.04 + T))`
- `e = es × RH / 100`, où RH est l’humidité relative en pourcentage.
- `AH = 1000 × e / (461.5 × (T + 273.15))` en g/m³, selon la loi des gaz parfaits pour la vapeur d’eau.

Pour la température à laquelle la condensation peut commencer, utilisez le [calculateur de point de rosée](../dew-point-calculator/). Pour les grammes de vapeur par kilogramme d’air sec, utilisez le rapport d’humidité dans le [calculateur de température humide](../wet-bulb-calculator/).

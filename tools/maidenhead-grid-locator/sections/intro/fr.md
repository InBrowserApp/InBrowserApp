## Trouver son carré Maidenhead

Saisissez d’abord la latitude puis la longitude en degrés décimaux. Par exemple, `41.7148, -72.727` donne `FN31pr` sur six caractères. Avec des virgules décimales, séparez les coordonnées par un point-virgule : `41,7148; -72,727`. Convertissez les degrés, minutes et secondes avec le [convertisseur de coordonnées](../dms-coordinate-converter/).

Les radioamateurs utilisent les locators Maidenhead, aussi appelés locators QTH, pour échanger des positions approximatives lors des contacts et dans les journaux de concours. Un locator décrit une zone. `fn31PR` donne le centre de cette zone, environ `41.7291667, -72.7083333`. Les coordonnées initiales de la station ne peuvent pas être retrouvées à partir du code.

## Quelle est la précision d’un locator ?

Chaque paire code d’abord la longitude puis la latitude. Les paires supplémentaires réduisent la zone et précisent la position. Choisissez la précision demandée par le correspondant ou le règlement du concours.

- `FN` est un champ de 20° de longitude sur 10° de latitude.
- `FN31` est un carré de 2° sur 1°.
- `FN31pr` est un sous-carré de 5 sur 2,5 minutes d’arc.
- `FN31pr21` est un carré étendu de 30 sur 15 secondes d’arc.

La largeur en kilomètres diminue vers les pôles. Un point sur une limite interne appartient à la cellule située au nord ou à l’est. Les limites extérieures +90° et +180° utilisent la dernière ligne et la dernière colonne.

## Distance et cap entre carrés

Saisissez un second locator pour estimer la plus courte distance à la surface de l’ellipsoïde WGS 84. Le cap initial se mesure dans le sens horaire depuis le nord vrai, au centre du premier carré. Les deux extrémités sont les centres des carrés, même si vous avez saisi des coordonnées. Modifier la longueur du locator peut donc changer l’estimation.

Cette distance ne modélise pas la propagation radio. Pour des positions de stations connues, utilisez plutôt la [distance entre coordonnées GPS](../latitude-longitude-distance-calculator/). Tous les calculs sont locaux et ne demandent pas votre position.

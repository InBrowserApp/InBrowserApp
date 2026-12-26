## Quel volume de plastique est extrudé chaque seconde ?

Relevez la largeur de ligne dans le trancheur. Elle peut différer du diamètre de la buse. Indiquez la hauteur de couche et la vitesse d’impression d’une ligne en mm/s. Les déplacements sans extrusion sont exclus. Le débit volumique en mm³/s correspond au volume de plastique fondu extrudé par seconde. À 100 %, le multiplicateur d’extrusion conserve le volume nominal du trancheur. Modifier ce pourcentage change la quantité extrudée.

Pour une section rectangulaire, multipliez la largeur par la hauteur, puis l’aire obtenue par la vitesse. Avec une largeur de 0,45 mm, une hauteur de 0,2 mm et une vitesse de 100 mm/s, la section mesure 0,09 mm² et le débit requis est de 9 mm³/s.

## Quelle vitesse permet votre tête chauffante ?

Divisez le débit maximal mesuré par l’aire de la section. Aux mêmes dimensions, 12 mm³/s donnent environ 133,33 mm/s. Dans le modèle rectangulaire, doubler uniquement la hauteur de couche divise cette vitesse par deux. Vérifiez séparément les lignes de remplissage plus larges et les premières couches plus épaisses.

La limite indiquée sert d’exemple. Testez votre buse et votre filament à la température prévue et gardez une marge pour une extrusion régulière. L’accélération, le refroidissement et les trajets courts peuvent réduire la vitesse réelle. Vérifiez les trajectoires après tranchage dans la [Visionneuse de G-code](../gcode-viewer/) ou le contenu de la bobine avec le [Calculateur de filament restant](../remaining-filament-calculator/).

## Quand choisir les bouts arrondis ?

Certains trancheurs modélisent la section d’une ligne écrasée sur la couche précédente par un rectangle flanqué de deux demi-cercles. Pour une largeur w et une hauteur h, l’aire vaut `(w − h) × h + π × h² / 4`. Le débit de l’exemple passe à environ 8,14 mm³/s. Choisissez le modèle de votre trancheur. Un fil suspendu lors d’un pontage a une section différente.

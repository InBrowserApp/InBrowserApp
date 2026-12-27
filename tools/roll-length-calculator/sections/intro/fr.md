## Mesurer un rouleau entamé sans le dérouler

Mesurez le diamètre complet en passant par le centre du rouleau. Mesurez ensuite le **diamètre extérieur du mandrin**, paroi du tube comprise. Le trou central est plus petit. Si le matériau est enroulé sans mandrin, saisissez 0 pour son diamètre.

Utilisez l’épaisseur d’une seule couche, adhésif ou support restant sur le rouleau compris. Pour un film ou un papier fin, mesurez une pile de 20 couches et divisez par 20. Un mil vaut 0,001 pouce ou 25,4 µm. Le grammage du papier en g/m² ne suffit pas à déterminer son épaisseur.

## Calcul de la longueur du rouleau

Vu de face, le matériau occupe la surface entre deux cercles. Une fois déroulée, cette même section forme un long rectangle. Sa longueur L multipliée par l’épaisseur de couche t est égale à la surface de l’anneau. La largeur du rouleau s’annule.

`L = π × (D² − d²) / (4t)`

Utilisez la même unité pour le diamètre du rouleau D, celui du mandrin d et l’épaisseur t. Le calculateur convertit les mesures. Avec un rouleau de 120 mm, un mandrin de 40 mm et un matériau de 100 µm, l’épaisseur radiale enroulée est de 40 mm et la longueur estimée est de **100,53 m**.

## Vérifier un dévidoir ou estimer l’épaisseur d’une couche

- Choisissez **Diamètre du rouleau** pour vérifier si une longueur connue tient dans le dévidoir. Le diamètre extérieur est `D = √(d² + 4Lt / π)`. Prévoyez assez de place pour que le rouleau tourne.
- Choisissez **Épaisseur du matériau** si vous connaissez la longueur d’origine d’un rouleau complet. Vous obtenez l’épaisseur effective d’une couche enroulée. Utilisez-la pour estimer la longueur restante d’un rouleau similaire.

L’estimation suppose un enroulement régulier. Les espaces d’air, la compression ou un rouleau aplati peuvent modifier le résultat. Pour un papier peint à raccords, utilisez le [calculateur de papier peint](../wallpaper-calculator/) pour prévoir les découpes. Pour un filament rond d’imprimante 3D, estimez le [filament restant par son poids](../remaining-filament-calculator/).

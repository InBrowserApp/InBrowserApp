## Quel débit un canal peut-il transporter ?

Choisissez **Calculer le débit** pour estimer le débit à une hauteur d’eau connue. Choisissez **Calculer la hauteur** pour estimer la hauteur normale correspondant à un débit cible. Mesurez la hauteur verticalement du fond à la surface de l’eau. Le changement d’unités convertit les dimensions et le débit.

- Pour une rigole rectangulaire, saisissez la largeur intérieure et réglez le fruit des talus sur 0.
- Pour un fossé trapézoïdal dont les côtés avancent de 2 m horizontalement pour 1 m de hauteur, saisissez 2. Utilisez la largeur du fond plat sans les talus.
- Pour un canal symétrique en V, réglez la largeur du fond sur 0 et saisissez un fruit positif.

Saisissez la pente longitudinale du fond en pourcentage. Une chute de 1 m sur 1 000 m correspond à 0,1 %. Utilisez le [calculateur de pente](../slope-calculator/) si vous connaissez le dénivelé et la distance horizontale. Choisissez le n de Manning selon le revêtement réel et son état. La végétation et les débris augmentent la résistance. Un n plus élevé donne donc un débit plus faible à hauteur égale.

## Exemple de rigole rectangulaire

Avec un fond de 2 m de large, une hauteur d’eau de 1 m et des parois verticales, la section mouillée est de 2 m². Le fond et les deux parois mouillées donnent un périmètre mouillé de 4 m. La surface libre est exclue. Le rayon hydraulique est donc de 0,5 m. Pour une pente du fond de 0,1 % et un n de 0,015, la vitesse moyenne est d’environ 1,328 m/s et le débit de 2,656 m³/s.

## Formule de Manning et hauteur normale

Pour une largeur de fond b, une hauteur d’eau y et un fruit des talus z, la section est `A = y(b + zy)` et le périmètre mouillé est `P = b + 2y√(1 + z²)`. Le rayon hydraulique est `R = A/P`. Avec la pente S exprimée en décimal, les équations métriques sont `V = R^(2/3) × √S / n` et `Q = AV`. Les mesures en pieds sont converties en mètres pour le calcul. Le calculateur ajuste y jusqu’à ce que le débit calculé corresponde au débit cible.

Cette estimation suppose que la pente de la ligne d’énergie est égale à celle du fond. Les remous, les courbes et les changements de section peuvent modifier le niveau de l’eau. Prévoyez séparément une revanche lors de la comparaison avec la hauteur des berges. Pour une conduite pleine de vitesse connue, utilisez le [calculateur de débit en conduite](../pipe-flow-rate-calculator/).

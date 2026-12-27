## Convertir le FOV horizontal et vertical

Le champ de vision (FOV) détermine la portion du jeu visible à l’écran. L’angle horizontal va du bord gauche au bord droit et l’angle vertical du haut vers le bas. Sélectionnez l’angle indiqué par le jeu, saisissez sa valeur en degrés et précisez le format de la fenêtre. Utilisez l’autre angle pour retrouver le même cadrage dans un jeu qui mesure le FOV sur l’autre axe.

En 16:9, 90° à l’horizontale correspondent à environ 58,72° à la verticale. En 3440 × 1440, les mêmes 90° donnent environ 45,43° à la verticale. Saisissez la largeur et la hauteur réelles, car la mention 21:9 n’est qu’une approximation.

## Régler un écran plat pour la simulation automobile

Choisissez l’option de l’écran et indiquez la diagonale visible en pouces. Dans votre position de conduite habituelle, mesurez la distance entre vos yeux et le centre de l’écran. Un écran 16:9 de 27 pouces à 60 cm couvre environ 52,96° à l’horizontale et 31,30° à la verticale. En vous rapprochant, vous augmentez les deux angles. Vérifiez les dimensions avec le [Calculateur de dimensions d’écran et de PPI](../screen-size-ppi-calculator/).

Ces valeurs supposent un seul écran plat centré devant vous. Les écrans incurvés, les écrans latéraux inclinés et les jeux utilisant un format de référence fixe ou un curseur sans degrés demandent des réglages spécifiques. Le FOV modifie le cadrage. Pour la souris, utilisez le [Calculateur eDPI](../edpi-calculator/).

## Calcul des angles

En perspective avec des pixels carrés, le rapport des tangentes des demi-angles est égal au rapport largeur/hauteur. Pour l’angle horizontal H et l’angle vertical V, on a `tan(H / 2) = tan(V / 2) × width / height`. Divisez la demi-largeur de l’écran par le recul et doublez l’arc tangente du résultat pour obtenir H. Remplacez la largeur par la hauteur pour obtenir V.

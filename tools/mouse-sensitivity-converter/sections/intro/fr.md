## Harmoniser la sensibilité entre les jeux

Choisissez votre jeu actuel et saisissez votre sensibilité et le DPI de votre souris. Laissez le nouveau DPI vide pour conserver le même réglage. Les résultats indiquent la sensibilité de chaque jeu au DPI choisi. Les valeurs copiées utilisent un point décimal, même si votre navigateur affiche une virgule.

Par exemple, à 800 DPI, une sensibilité VALORANT de `0.33` correspond à `1.05` dans Counter-Strike 2 (CS2) et à `3.5` dans Overwatch 2. Dans les trois jeux, un tour complet demande environ 49,48 cm de déplacement. À 1600 DPI, le réglage CS2 est divisé par deux, soit `0.525`.

## Mesurer les cm/360°

Dans une zone d’entraînement, visez un repère fixe sans zoomer. Marquez la position de la souris, déplacez-la horizontalement jusqu’à retrouver le même point après un tour complet, puis mesurez la distance en centimètres. Choisissez l’option de distance mesurée et saisissez cette distance ainsi que le DPI prévu. Cela fonctionne aussi si votre jeu de départ ne figure pas dans la liste.

## Pourquoi un même eDPI peut donner des sensations différentes

Le yaw est l’angle horizontal en degrés par unité de mouvement de la souris à une sensibilité de 1. Les valeurs par défaut utilisées ici sont `0.07` pour VALORANT, `0.0066` pour Overwatch 2 et `0.022` pour CS2, Apex Legends et Team Fortress 2 (TF2). Un pouce vaut 2,54 cm ; la formule est `cm/360° = 360 × 2.54 / (DPI × sensitivity × yaw)`. Le [calculateur eDPI](../edpi-calculator/) compare les réglages au sein d’un même jeu, où le yaw reste constant.

Ces estimations supposent une entrée linéaire et l’échelle horizontale par défaut. L’accélération de la souris, un yaw personnalisé et la visée peuvent modifier le résultat. Un [champ de vision](../gaming-fov-calculator/) différent change la vitesse apparente de déplacement de la scène. Si le jeu arrondit ou limite le réglage, utilisez la valeur disponible la plus proche et vérifiez un tour complet en jeu.

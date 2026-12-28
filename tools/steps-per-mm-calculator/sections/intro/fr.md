## Combien d’impulsions de pas déplacent un axe de 1 mm ?

Utilisez le nombre de pas entiers du moteur, le réglage des micropas du pilote et la distance parcourue par le chariot en un tour de moteur. Divisez les impulsions par tour par cette distance pour obtenir les **pas par millimètre**.

Un moteur de 1,8° effectue `360 / 1.8 = 200` pas entiers par tour. Avec des micropas de 1/16 de pas, le contrôleur envoie `200 × 16 = 3200` impulsions par tour. Utilisez la subdivision configurée pour l’entrée de pas du pilote. Une interpolation interne vers une résolution supérieure ne modifie pas ce nombre.

## Courroies crantées et vis de déplacement

Pour un axe à courroie, multipliez l’écartement des dents par le nombre de dents de la **poulie motrice**. Avec un pas de 2 mm et 20 dents, un tour déplace la courroie de 40 mm. Le réglage est `3200 / 40 = 80` pas/mm. Une impulsion représente un déplacement nominal de 0,0125 mm, soit 12,5 µm.

Pour un axe à vis, saisissez directement l’**avance** si la fiche indique le déplacement par tour. Sinon, multipliez le pas du filetage par le nombre de départs de filet. Le pas est l’écartement axial entre deux filets voisins. Comptez les départs de filet indépendants à l’extrémité de la vis. Un pas de 2 mm et quatre départs de filet donnent `2 × 4 = 8 mm` par tour et `3200 / 8 = 400` pas/mm. Prendre 2 mm pour l’avance donnerait un réglage quatre fois trop élevé.

## Quelle valeur saisir dans le contrôleur ?

Marlin et GRBL utilisent les pas par millimètre pour les axes linéaires. Klipper utilise `rotation_distance` en millimètres et configure séparément les pas du moteur et les micropas. Dans les exemples ci-dessus, cette distance vaut 40 pour la courroie et 8 pour la vis. Modifier les micropas change le nombre d’impulsions, mais pas le déplacement mécanique par tour.

Ces calculs supposent une poulie ou une vis entraînée directement et un déplacement identique du chariot et de la courroie ou de l’écrou. Les réducteurs et les systèmes à poulies mobiles nécessitent leurs rapports de transmission réels. Le jeu, la flexion et la charge du moteur peuvent limiter la précision de positionnement. Vérifiez le montage par un mouvement court et lent là où l’axe dispose de suffisamment de place. Pour mesurer l’avance du filament, utilisez le [calculateur de calibrage de l’extrudeur](/fr/tools/extruder-calibration-calculator/).

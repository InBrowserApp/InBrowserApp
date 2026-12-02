## Estimer le temps de réverbération d’une pièce

Le RT60 est le temps nécessaire pour que le niveau sonore baisse de 60 dB après l’arrêt de la source. Saisissez les dimensions intérieures **Longueur**, **Largeur** et **Hauteur** d’une pièce rectangulaire en mètres ou en pieds. Attribuez un coefficient d’absorption acoustique au **Sol**, au **Plafond** et aux **Murs**. Les estimations et les courbes de décroissance se mettent à jour à chaque modification.

## Choisir les coefficients d’absorption

Un coefficient de 0 correspond à une surface parfaitement réfléchissante. Un coefficient de 1 correspond à une absorption totale. Utilisez les valeurs indiquées dans les fiches techniques pour la même bande d’octave, par exemple celle de 500 Hz. Le champ des murs représente les quatre murs. Si vous mélangez plusieurs matériaux, faites la moyenne de leurs coefficients en les pondérant par leurs surfaces. Dans une pièce de 6 × 4 × 2,7 m, avec des coefficients de 0,15 au sol, 0,10 au plafond et 0,20 sur les murs, l’aire d’absorption équivalente est de 16,8 m². Le temps estimé est d’environ 0,62 s selon Sabine et 0,57 s selon Eyring.

## Comparer les estimations de Sabine et d’Eyring

La formule de Sabine estime le RT60 par `0,161 × V / A`, où `V` est le volume en mètres cubes et `A` la somme des aires de chaque surface multipliées par leur coefficient. Celle d’Eyring utilise `0,161 × V / [−S × ln(1 − A/S)]`, où `S` est l’aire totale des surfaces. Les valeurs sont proches quand l’absorption moyenne est faible et s’écartent quand elle augmente. Chaque courbe de décroissance montre le niveau relatif depuis l’arrêt de la source jusqu’au seuil de −60 dB.

## Comprendre le modèle de la pièce

Les deux formules supposent que le son se diffuse dans toute la pièce et que l’absorption se répartit sur ses surfaces. Le calcul prend en compte l’absorption des surfaces pour une seule bande de fréquences. L’absorption par l’air est exclue. Dans une pièce réelle, le son peut décroître à des vitesses différentes selon la fréquence ou l’emplacement, notamment près d’une résonance de basse fréquence. Comparez les options de traitement acoustique grâce à l’estimation, puis vérifiez le résultat par une mesure dans la pièce aménagée.

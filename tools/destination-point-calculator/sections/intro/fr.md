## Trouver des coordonnées à partir d’un azimut et d’une distance

Pour projeter un point depuis un indice de géocaching ou une note de terrain, saisissez d’abord la latitude de départ, puis la longitude. Utilisez des degrés décimaux, par exemple `51.5074, -0.1278`. Avec des virgules décimales, séparez les nombres par un point-virgule. Convertissez d’abord les [degrés, minutes et secondes](../dms-coordinate-converter/) si nécessaire.

Saisissez la direction dans le sens horaire depuis le nord vrai. Un azimut de 0° ou 360° pointe au nord, 90° à l’est, 180° au sud et 270° à l’ouest. Une boussole magnétique nécessite une correction de déclinaison magnétique locale. Choisissez une unité de distance et copiez la destination ou utilisez-la comme départ de l’étape suivante. Les coordonnées restent dans votre navigateur.

## Calcul du point d’arrivée

Le calcul suit une géodésique sur l’ellipsoïde WGS 84. En partant de `0, 0` et en allant vers l’est sur 111319,49 m le long de l’équateur, on arrive près de `0, 1`. En franchissant le méridien 180°, la longitude passe de l’est à l’ouest ou inversement.

L’azimut final est la direction de déplacement à l’arrivée. Il peut différer de l’azimut initial car les méridiens convergent. Le calcul ignore routes, altitude et relief. Pour trouver la plus courte distance de surface et l’azimut initial entre deux points connus, utilisez [distance entre coordonnées GPS](../latitude-longitude-distance-calculator/).

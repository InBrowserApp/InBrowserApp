## L’écoulement est-il laminaire ou turbulent ?

Pour une conduite circulaire pleine, saisissez la vitesse moyenne dans la section et le diamètre intérieur. De l’eau à 20 °C circulant à 1 m/s dans une conduite de 25 mm a un nombre de Reynolds d’environ 24 900. Cela indique un écoulement turbulent. Si vous connaissez le volume fourni par minute, utilisez d’abord le [calculateur de débit en conduite](../pipe-flow-rate-calculator/) pour trouver la vitesse.

Pour un fluide newtonien dans une conduite circulaire droite, l’écoulement est généralement laminaire sous 2 300 et turbulent au-dessus de 4 000. Ce calculateur inclut les deux bornes dans la zone de transition. La rugosité, les conditions d’entrée et les perturbations peuvent déplacer cette transition. Pour d’autres formes, choisissez la longueur adaptée au problème, par exemple la corde d’une aile. Les seuils des conduites ne s’appliquent pas.

## Formule du nombre de Reynolds

Le nombre de Reynolds compare les forces d’inertie et de viscosité et n’a pas d’unité. Multipliez la vitesse `v` par la longueur caractéristique `L` et divisez par la viscosité cinématique `ν`.

`Re = vL / ν = ρvL / μ`

Si vous connaissez la viscosité dynamique `μ`, saisissez aussi la masse volumique `ρ`. Le calculateur utilise `ν = μ / ρ`. Un centipoise (cP) équivaut à une millipascal-seconde. Un centistoke (cSt) équivaut à un millimètre carré par seconde.

## Quelle viscosité utiliser ?

Les valeurs prédéfinies utilisent des viscosités cinématiques approximatives à 20 °C de 1,004 cSt pour l’eau et de 15,1 cSt pour l’air à une atmosphère. Dans d’autres conditions, utilisez les propriétés à la température et à la pression réelles de fonctionnement. Le [calculateur de masse volumique](../density-calculator/) peut vous aider si vous connaissez la masse et le volume.

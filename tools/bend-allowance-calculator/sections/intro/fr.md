## De la pièce pliée au flan plat

Utilisez ce calculateur pour un pli à rayon intérieur constant. Saisissez l’épaisseur de la tôle et le rayon intérieur fini dans la même unité. L’angle de pliage mesure la rotation depuis la position à plat. Si le plan indique l’angle intérieur, soustrayez-le de 180°.

Pour obtenir la longueur développée, prolongez les deux faces extérieures jusqu’à leur intersection imaginaire. Mesurez A et B de cet angle jusqu’à chaque extrémité. Si vous connaissez déjà les deux longueurs droites jusqu’aux points de tangence, ajoutez-y directement la zone de pliage.

## Zone de pliage et perte au pli

La fibre neutre conserve sa longueur pendant le pliage. Le facteur K est sa distance à la face intérieure divisée par l’épaisseur de la tôle. Pour une épaisseur T, un rayon intérieur R et un angle de pliage θ en radians, la longueur de l’arc sur cette fibre est la **zone de pliage**.

- Zone de pliage `BA = θ × (R + K × T)`
- Retrait extérieur de chaque aile `S = (R + T) × tan(θ / 2)`
- Perte au pli `BD = 2 × S − BA`
- Longueur développée `L = A + B − BD`

Pour un pli de 90° dans une tôle de 2 mm, avec un rayon intérieur de 3 mm et K = 0,4, la zone de pliage vaut 5,969 mm et chaque retrait vaut 5 mm. Soustrayez une seule fois la perte au pli de 4,031 mm de la somme des ailes extérieures de 50 mm et 30 mm. Le flan mesure 75,969 mm.

## Choisir un facteur K

La valeur initiale de 0,4 est un exemple. Le matériau, l’outillage et le procédé de formage influencent le résultat. Utilisez une table de pliage d’atelier ou vérifiez une pièce d’essai avant de découper une série. Une aile plus courte que le retrait ne peut pas atteindre le point de tangence. L’outillage utilisé peut exiger une aile plus longue.

Ce modèle ne couvre ni les ourlets ni les plis multiples. Une fois la longueur du flan connue, estimez le [poids du métal](../metal-weight-calculator/) ou planifiez des découpes répétées avec l’[optimiseur de découpe linéaire](../linear-cut-list-optimizer/).

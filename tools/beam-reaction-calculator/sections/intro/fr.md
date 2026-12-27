## Quelle charge reprend chaque appui ?

Une poutre simplement appuyée possède un appui articulé à gauche en A et un appui mobile à droite en B. Une charge ponctuelle proche de A exerce plus de force sur A. Une charge uniforme sur toute la portée ajoute la même force à chaque appui. Les résultats indiquent les forces ascendantes exercées par les appuis sur la poutre.

Choisissez les unités puis saisissez la distance entre les appuis. Le changement d’unité conserve les nombres saisis. Ajoutez une ligne par force descendante et mesurez chaque position depuis A. Pour modéliser le poids propre de la poutre, divisez son poids total par sa longueur et ajoutez cette valeur à la charge uniforme.

## Exemple avec une charge ponctuelle et une charge uniforme

Sur une poutre de 6 m, une charge de 12 kN agit à 2 m de A. Une charge uniforme de 2 kN/m ajoute 12 kN qui agissent au milieu, à 3 m de A. La force descendante totale est de 24 kN.

Le [moment d’une force](../torque-calculator/) est le produit de la force par sa distance perpendiculaire au pivot. Par rapport à A, les charges produisent `12 × 2 + 12 × 3 = 60 kN·m`. La réaction en B équilibre ce moment, donc `R_B = 60 ÷ 6 = 10 kN`. À gauche, `R_A = 24 − 10 = 14 kN`. Les deux réactions totalisent 24 kN.

## Quand utiliser ce calcul

Pour une charge uniforme seule, supprimez les charges ponctuelles. Pour une charge ponctuelle seule, laissez la charge uniforme vide. Une charge directement au-dessus d’un appui est entièrement reprise par celui-ci. Plusieurs masses suspendues ont le même effet sur les réactions que leur poids total appliqué à leur [centre de masse](../center-of-mass-calculator/).

Ce modèle suppose des charges verticales statiques, sans porte-à-faux ni couples appliqués. Il ne vérifie ni la résistance et la flèche de la poutre ni la capacité des appuis. Utilisez des [unités de force](../force-calculator/) comme le newton pour les charges ponctuelles. Le kilogramme mesure une masse.

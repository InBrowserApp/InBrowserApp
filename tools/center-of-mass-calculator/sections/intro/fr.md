## Saisir une liste de masses ponctuelles

Collez les colonnes d’un tableur sans l’en-tête. Commencez chaque ligne par une masse positive. Utilisez `m x` pour une droite, `m x y` pour un plan ou `m x y z` pour l’espace. Le nombre de colonnes détermine la dimension. Les coordonnées négatives sont acceptées. Omettez les symboles d’unité et les séparateurs de milliers.

Mesurez toutes les positions depuis la même origine. Par exemple, si les masses sont en kilogrammes et les positions en centimètres, la masse totale est en kilogrammes et les coordonnées du centre sont en centimètres. Pour inclure une pièce étendue, utilisez son propre centre de masse comme position.

## Formule du centre de masse et exemple

Chaque coordonnée est une [moyenne pondérée](../weighted-average-calculator/) dont le poids est la masse. Pour la coordonnée x, `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Répétez le calcul pour y et z si ces coordonnées sont présentes.

Placez 2 kg en (0, 0), 1 kg en (6, 0) et 3 kg en (0, 4). La masse totale est de 6 kg. La coordonnée x est `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. La coordonnée y est `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. Le centre est en **(1, 2)**, même si aucune masse ne s’y trouve.

## Le centre de gravité est-il identique ?

Dans un champ gravitationnel uniforme, le centre de gravité coïncide avec le centre de masse. Pour deux masses égales, il se trouve au [milieu](../distance-and-midpoint-calculator/). Pour des masses inégales, il se trouve plus près de la plus lourde.

Pour trouver le point d’équilibre d’une poutre, saisissez chaque charge et sa position signée le long de la poutre. Incluez la poutre elle-même si sa masse compte. Le [calculateur de moment de force](../torque-calculator/) peut vous aider à vérifier l’effet de rotation d’une force autour d’un pivot.

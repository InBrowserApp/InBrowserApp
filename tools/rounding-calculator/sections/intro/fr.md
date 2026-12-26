## Arrondir une colonne de nombres

Collez un nombre par ligne et choisissez le nombre de décimales. Utilisez zéro décimale pour obtenir des entiers. Avec deux décimales, `7,5` devient `7,50`. Copiez les résultats dans le tableur dans le même ordre. Les lignes vides restent en place.

## Arrondir à un multiple

Choisissez un pas de `10` pour arrondir aux dizaines, ou de `0,05` pour des prix par incréments de cinq centimes. Avec la règle par défaut, `2,975` est exactement à mi-chemin entre `2,95` et `3,00` et s’arrondit à `3,00`. Le calculateur compare les valeurs décimales exactement : les approximations en virgule flottante ne modifient pas le choix en cas d’égalité.

## Que se passe-t-il en cas d’égalité ou pour un nombre négatif ?

À deux décimales, l’arrondi des égalités à l’opposé de zéro donne `1,01` pour `1,005` et `-1,01` pour `-1,005`. L’arrondi des égalités au pair choisit le multiple pair du pas, soit ici `1,00` et `-1,00`.

Pour arrondir `-2,7` à l’entier, l’arrondi vers le haut donne `-2` et celui vers le bas `-3`. L’arrondi vers zéro supprime la fraction quel que soit le signe.

Pour les mesures dont la précision dépend du premier chiffre non nul, utilisez le [calculateur de chiffres significatifs](../significant-figures-calculator/). Convertissez les puissances de dix en décimaux avec le [convertisseur de notation scientifique](../scientific-notation-converter/).

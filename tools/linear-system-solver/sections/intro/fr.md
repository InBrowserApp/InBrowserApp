## Saisir un système d’équations linéaires

Choisissez 2 × 2 pour deux équations à deux inconnues x et y, ou 3 × 3 pour trois équations à trois inconnues x, y et z. Regroupez les termes contenant les inconnues à gauche et les constantes à droite. Saisissez les coefficients dans le même ordre sur chaque ligne. Pour `x − 2y = 5`, entrez `1`, `-2` et `5`. Si une inconnue est absente, indiquez 0. Utilisez des fractions comme `1/3` pour éviter les arrondis.

Un guichet a vendu sept billets pour un total de 18 euros. Un billet enfant coûte 2 euros et un billet adulte 3 euros. Si x désigne le nombre de billets enfants et y celui de billets adultes, on obtient `x + y = 7` et `2x + 3y = 18`. Le guichet a vendu trois billets enfants et quatre billets adultes. En remplaçant les inconnues par ces valeurs, on vérifie le nombre de billets, `3 + 4 = 7`, et la recette, `2 × 3 + 3 × 4 = 18`.

## Suivre les étapes de l’élimination de Gauss-Jordan

La matrice augmentée comporte une ligne par équation. Sa dernière colonne contient les seconds membres. La méthode de Gauss-Jordan consiste à échanger deux lignes, à diviser une ligne par un nombre non nul ou à ajouter à une ligne un multiple d’une autre. Chaque opération conserve les solutions du système.

Dans l’exemple des billets, `R2 ← R2 − 2 × R1` signifie qu’on soustrait à la deuxième ligne le double de la première. On obtient `y = 4`. En retranchant cette valeur de 7, on trouve `x = 3`.

## Combien de solutions le système admet-il ?

- **Solution unique**. Chaque inconnue a une valeur déterminée.
- **Aucune solution**. Une ligne donne une contradiction comme `0 = 3`.
- **Une infinité de solutions**. Au moins une inconnue est libre et aucune ligne ne donne de contradiction. Dans le système formé par `x + y = 7` et `2x + 2y = 14`, on peut donner à y n’importe quelle valeur réelle t. On a alors `x = 7 − t`.

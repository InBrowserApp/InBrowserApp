## Construire une table de vérité et une table de Karnaugh

Choisissez deux, trois ou quatre variables. Sélectionnez une sortie dans l’une des deux tables pour passer successivement à `0`, `1` et `X`. Toute modification est répercutée dans les deux tables. Les petits nombres dans la table de Karnaugh sont les indices des lignes de la table de vérité. Ainsi, la case `5` de la table à quatre variables correspond à `A B C D = 0 1 0 1`.

Choisissez **Somme de produits** (SOP) ou **Produit de sommes** (POS) pour afficher une expression booléenne minimale. Sélectionnez un groupe pour mettre ses cases en évidence, puis utilisez **Copier l’expression** pour copier le résultat. **Effacer** remet toutes les sorties de la table en cours à `0`. Chaque nombre de variables conserve sa propre table. Utilisez **Annuler la modification** pour rétablir la table précédente après avoir modifié une valeur, effacé la table ou chargé un exemple.

## Essayer un groupe qui relie les bords de la table

Dans l’exemple initial à quatre variables, les cases à `1` sont `0, 2, 5, 7, 8, 10, 13, 15`. Les en-têtes des lignes et des colonnes suivent l’ordre du code de Gray `00, 01, 11, 10`. Ainsi, deux cases voisines ne diffèrent que d’un bit d’entrée. Les bords gauche et droit sont voisins, tout comme les bords supérieur et inférieur.

Les quatre coins ont en commun `B = 0` et `D = 0`, ce qui donne le terme `B'D'`. Les cases `5, 7, 13, 15` ont en commun `B = 1` et `D = 1`, ce qui donne `BD`. On obtient ainsi l’expression simplifiée `B'D' + BD`, vraie lorsque `B` et `D` sont égaux.

## À quoi correspondent SOP, POS et les cases indifférentes ?

La **somme de produits (SOP)** regroupe les cases à `1`. Chaque groupe donne un terme ET, puis on combine les termes avec OU. Le **produit de sommes (POS)** regroupe les cases à `0`. Chaque groupe donne un terme OU, puis on combine les termes avec ET. L’apostrophe indique la négation, donc `B'` signifie NON B.

Attribuez la valeur `X` à une sortie lorsque les deux valeurs sont acceptables pour cette combinaison d’entrées. Ces cases peuvent être intégrées à un groupe si elles réduisent le nombre de termes ou d’occurrences des variables. Le solveur minimise d’abord le nombre de termes, puis le nombre d’occurrences des variables. Plusieurs expressions peuvent atteindre le même minimum.

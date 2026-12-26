## Comment calculer une matrice de corrélation

Copiez les colonnes d’un tableur avec leurs noms sur la première ligne. Chaque ligne correspond à une observation, par exemple les ventes et la météo d’un même jour. Écartez les dates, identifiants et autres libellés. Sans en-têtes, décochez l’option de la première ligne pour utiliser A, B, C, etc. Avec une virgule décimale, séparez les colonnes par des tabulations ou des points-virgules.

Lisez la case à l’intersection de deux variables. Sur les six jours de l’exemple, la corrélation de Pearson entre température et ventes de boissons froides vaut environ **0,951**, contre **−0,922** pour les boissons chaudes. La matrice est symétrique. La diagonale compare chaque colonne à elle-même.

## Pearson ou Spearman ?

Le **r de Pearson** mesure la liaison linéaire. On divise la somme des produits des écarts appariés à leurs moyennes par la racine carrée du produit des deux sommes de carrés des écarts. Une seule valeur aberrante peut modifier sensiblement le résultat. Examinez le nuage de points de deux variables dans le [calculateur de régression linéaire](../linear-regression-calculator/).

Le **ρ de Spearman** mesure la régularité avec laquelle une variable augmente ou diminue quand l’autre augmente. Il applique la formule de Pearson aux rangs. Les ex æquo prennent le rang moyen. Pour les ventes de boissons froides, les deux jours à 22 degrés ont chacun le rang 4,5 pour la température.

## Que signifient les couleurs et les effectifs ?

Une valeur proche de +1 indique une forte relation positive, et une valeur proche de −1 une forte relation négative. Un zéro peut masquer une relation courbe. Une corrélation seule ne prouve aucun lien de causalité.

Chaque case utilise uniquement les lignes où les deux valeurs sont présentes et recalcule les rangs sur ces lignes. Un nombre de visiteurs manquant réduit à cinq l’effectif des paires concernées. Avec deux observations seulement et deux variables qui varient, le coefficient vaut toujours +1 ou −1. Vérifiez donc **n**. La corrélation avec une colonne constante est indéfinie.

Copiez les coefficients dans un tableur ou téléchargez le CSV. Les noms des colonnes sont inclus et les valeurs indéfinies restent vides. Pour comparer les dispersions, utilisez le [générateur de boîtes à moustaches](../box-plot-maker/).

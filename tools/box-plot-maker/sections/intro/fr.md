## Créer une boîte à moustaches à partir d’une série de nombres

Collez une colonne de tableur ou saisissez des nombres séparés par des espaces, des points-virgules ou des sauts de ligne. Utilisez la virgule décimale et omettez les séparateurs de milliers. Le graphique s’actualise à chaque modification. Téléchargez le SVG pour le redimensionner sans perte de netteté ou copiez les statistiques dans un rapport.

Essayez la série `1 2 3 4 5 6 7 8 20`. Le minimum vaut 1, le premier quartile 3, la médiane 5, le troisième quartile 7 et le maximum 20. Ces cinq nombres résument la distribution.

## Lire la boîte, les moustaches et les valeurs atypiques

La boîte représente les 50 % centraux de la série ordonnée, de Q1 à Q3. Sa largeur correspond à l’écart interquartile, `IQR = Q3 − Q1`. La médiane partage la série ordonnée en deux moitiés. Si Q1 et Q3 coïncident, la boîte se réduit à un trait.

Les moustaches s’arrêtent à la plus petite et à la plus grande des observations comprises entre les bornes `Q1 − 1.5 × IQR` et `Q3 + 1.5 × IQR`, bornes incluses. Dans l’exemple, l’écart interquartile vaut 4 et les bornes sont −3 et 13. Les moustaches s’arrêtent à 1 et à 8. La valeur 20 est atypique tout en restant le maximum de la série.

Si une valeur atypique se répète, un seul cercle la représente, mais chaque occurrence est comptée. Une valeur atypique peut être une observation valide. Vérifiez la source avant de l’écarter.

## Pourquoi les quartiles peuvent varier

L’outil trie les données, puis applique une interpolation linéaire à la position `(n − 1) × p`, en comptant à partir de zéro. Le paramètre `p` vaut 0,25, 0,5 ou 0,75. Pour la série `1 2 3 4`, Q1 vaut 1,75. Cette méthode correspond à la fonction QUARTILE.INC d’Excel. Calculer les médianes des deux moitiés de la série peut donner des résultats différents, surtout pour les petits échantillons.

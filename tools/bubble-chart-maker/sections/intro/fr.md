## Comment créer un graphique à bulles à partir d’un tableur ?

Collez une observation par ligne. Les deux premières colonnes déterminent la position horizontale et verticale de la bulle. La troisième définit son aire. Vous pouvez nommer chaque observation dans une quatrième colonne. Indiquez les unités dans l’en-tête pour les afficher sur les axes et dans la légende des tailles. Si les données commencent dès la première ligne, désactivez l’option des noms de colonnes.

Si vous utilisez la virgule décimale, séparez les colonnes par des tabulations ou des points-virgules. X et Y peuvent être négatifs. La taille doit être positive, car une bulle d’aire nulle serait invisible. Pour deux mesures et une catégorie, essayez le [nuage de points](../scatter-plot-maker/).

## Comment est calculée la taille des bulles ?

Dans l’exemple, l’article A totalise 100 commandes et l’article B en totalise 400. La bulle B a une aire quatre fois plus grande que celle de A et un rayon deux fois plus grand. Multiplier le rayon par quatre multiplierait l’aire par seize.

La valeur la plus élevée correspond au rayon maximal. Pour chaque autre valeur, on la divise par la valeur maximale, puis on multiplie la racine carrée du résultat par le rayon maximal. Modifier le rayon maximal conserve les rapports entre les aires. La légende des tailles suit la même échelle.

## Comment lire les bulles qui se chevauchent ?

Comparez les positions des centres des cercles. Le graphique trace les grandes bulles en premier pour laisser les petites visibles. Les très petites valeurs peuvent être difficiles à repérer et les bulles de mêmes coordonnées peuvent se masquer. Sélectionnez une ligne pour voir ses valeurs et placer sa bulle au premier plan. Le tableau donne les chiffres exacts.

Téléchargez le graphique en PNG pour un diaporama ou en SVG pour le modifier. Les deux formats conservent la mise en évidence. Sélectionnez « Toutes les bulles » avant le téléchargement pour retirer le marquage.

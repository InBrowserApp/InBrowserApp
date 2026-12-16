## Vérifier un sudoku sans voir la solution

Sélectionnez une case, puis saisissez un chiffre avec le pavé numérique à l’écran ou votre clavier. Utilisez les flèches pour vous déplacer et la touche Retour arrière ou Suppr pour effacer. Choisissez **Vérifier la grille** pour savoir si la solution est unique. La grille reste telle que vous l’avez saisie.

Pour obtenir un seul indice, sélectionnez une case vide et choisissez **Révéler une case**. Si la case sélectionnée est déjà remplie, le solveur passe à la prochaine case vide. Choisissez **Résoudre le sudoku** pour afficher toute la solution. Dans les deux cas, vous pouvez revenir à la grille de départ.

## Coller une grille sous forme de texte

Utilisez une ligne de 81 caractères ou neuf lignes de neuf caractères. Partez du coin supérieur gauche et lisez chaque ligne de gauche à droite. Remplacez chaque case vide par `0` ou `.`. Les espaces et les sauts de ligne sont ignorés. Par exemple, `53..7....` et `530070000` représentent la même première ligne.

Le chargement remplace la grille en cours. Vous pouvez copier la solution complète sous forme de neuf lignes de chiffres.

## Comprendre les résultats

Dans un sudoku classique, chaque chiffre de 1 à 9 doit figurer une seule fois dans chaque ligne, colonne et bloc de 3×3 cases. Un doublon signale un conflit direct. Même sans doublon visible, une grille peut être insoluble. En cas de contradiction, vérifiez les chiffres de départ sur l’original.

Si la solution est unique, chaque case vide ne peut prendre qu’une seule valeur permettant de compléter correctement la grille. Si plusieurs solutions existent, le solveur laisse la grille intacte. Vérifiez que vous n’avez pas oublié un chiffre en la recopiant.

Le solveur essaie plusieurs placements et s’arrête dès qu’il trouve une deuxième solution. Une limite de recherche évite que les grilles difficiles bloquent la page. Si elle est atteinte, le résultat reste indéterminé. La recherche s’effectue dans votre navigateur selon les règles classiques, sans contrainte sur les diagonales ni sommes imposées dans les cages du Killer Sudoku.

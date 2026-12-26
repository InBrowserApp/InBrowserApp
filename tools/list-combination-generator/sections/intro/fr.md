## Comment générer toutes les combinaisons ?

Collez chaque colonne dans une liste distincte. Utilisez **Ajouter une liste** pour aller jusqu’à six listes. Les espaces en début et fin de ligne, les lignes vides et les doublons dans une même liste sont ignorés. Les majuscules et les minuscules restent distinctes.

Pour deux coloris de chemise (`BK`, `WH`) et trois tailles (`S`, `M`, `L`), un trait d’union donne six lignes : `BK-S`, `BK-M`, `BK-L`, `WH-S`, `WH-M`, `WH-L`. Utilisez un espace entre les mots-clés ou laissez le séparateur vide pour accoler les codes.

## Combien de lignes obtient-on ?

Chaque ligne prend un élément de chaque liste. Multipliez les nombres d’éléments pour obtenir le total. Avec deux tissus au choix, on obtient **2 × 3 × 2 = 12** variantes. La dernière liste varie le plus vite. C’est un produit cartésien, aussi appelé jointure croisée. Pour compter les choix dans un seul ensemble, utilisez le [calculateur d’arrangements et de combinaisons](../permutation-combination-calculator/).

## Copier le texte ou télécharger les colonnes

L’aperçu affiche les 100 premières lignes. Dans les limites de sortie, la copie du texte et le téléchargement CSV incluent toutes les lignes. Le CSV réserve une colonne avec en-tête par liste et conserve les lignes dont le texte assemblé est identique. Renommez les colonnes dans l’[éditeur CSV](../csv-editor/). Pour limiter le risque d’exécution de formules, l’export ajoute une apostrophe devant les valeurs commençant par `=`, `+`, `-`, `@`. Tout se passe dans le navigateur.

L’aperçu abrège les éléments longs avec des points de suspension. La protection du CSV s’applique aussi après un point-virgule ou une tabulation (`A;=B` → `A;'=B`). Copiez le texte pour conserver les éléments entiers sans apostrophes ajoutées.

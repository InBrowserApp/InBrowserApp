## Générer une suite de nombres pour un tableur

Saisissez le début, la fin et le pas. Gardez **Nouvelle ligne** pour coller un nombre par ligne dans une colonne. Choisissez **Tabulation** pour remplir plusieurs colonnes sur une seule ligne. La virgule sépare les éléments par une virgule et une espace.

Pour des numéros de série, saisissez `007` au début, `012` à la fin et `2` comme pas. Ajoutez `INV-` comme préfixe et `.txt` comme suffixe. La liste contient `INV-007.txt`, `INV-009.txt` et `INV-011.txt`. Chaque nom est du texte. Le téléchargement les enregistre dans un seul fichier TXT.

## Pourquoi le dernier nombre manque-t-il parfois ?

La fin est une limite. Elle apparaît uniquement si un pas tombe dessus. De 10 à 1 avec un pas de 2, on obtient `10, 8, 6, 4, 2`. Gardez un pas positif dans les deux sens. Des bornes identiques produisent un élément.

## Conserver les zéros initiaux au collage

Les zéros initiaux de l’une des bornes définissent le nombre minimal de chiffres. Utilisez `001` pour trois chiffres ou `1` sans remplissage. Formatez les cellules de destination en texte avant de coller pour conserver les zéros.

Pour numéroter des lignes existantes, utilisez [Ajouter des numéros de ligne](/fr/tools/add-line-numbers/). Pour des valeurs aléatoires, utilisez le [générateur de nombres aléatoires](/fr/tools/random-number-generator/).

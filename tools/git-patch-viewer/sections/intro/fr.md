## Afficher un patch Git

Collez la sortie de `git diff --no-color` ou de `git show --format=`, ou choisissez **Ouvrir un fichier** pour lire un fichier local `.patch` ou `.diff`. Choisissez **Afficher le patch**, puis sélectionnez un fichier pour examiner ses modifications. **Ouvrir l’exemple** montre comment un patch peut contenir des modifications de texte et des changements qui concernent le fichier dans son ensemble. La visionneuse lit le patch dans votre navigateur.

## Lire un diff unifié

Un diff unifié regroupe les modifications voisines en blocs. Un en-tête comme `@@ -4,3 +4,4 @@` indique la ligne de départ et le nombre de lignes avant et après la modification. Les lignes commençant par `-` ont été supprimées, celles commençant par `+` ont été ajoutées et un espace initial désigne une ligne de contexte présente dans les deux versions. Les colonnes Avant et Après indiquent la position de chaque ligne dans les deux versions. Le marqueur de saut de ligne manquant concerne la ligne juste au-dessus.

## Repérer les renommages, les changements de permissions et les modifications binaires

Un patch Git peut signaler un renommage, une copie ou un changement de mode de fichier sans que le texte change. Par exemple, passer du mode `100644` à `100755` rend un fichier ordinaire exécutable. La visionneuse signale les modifications binaires dans la liste des fichiers. Elle lit aussi les pièces jointes textuelles standard produites par `git format-patch`.

## Voir les modifications d’un commit de fusion

Les diffs de fusion combinés utilisent plusieurs colonnes d’anciens numéros de ligne dans un même bloc. Pour afficher un patch unifié par parent, exécutez `git show -m --format= HEAD` sur le commit de fusion actuel. La visionneuse affiche les modifications contenues dans un patch. Pour comparer deux versions complètes d’un texte, utilisez le Comparateur de textes du site. [Format des patchs Git](https://git-scm.com/docs/diff-generate-patch.html)

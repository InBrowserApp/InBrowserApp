## Comment remplacer les tabulations par des espaces ?

Collez le code et reprenez la largeur de tabulation de votre éditeur. L’option **Indentation uniquement** modifie les espaces et tabulations avant le premier autre caractère de chaque ligne. Les tabulations dans les commentaires, le texte et les données restent intactes. Désactivez cette option pour traiter aussi les séparateurs de colonnes d’un rapport en texte brut.

Avec une police à chasse fixe, les deux textes peuvent sembler identiques. Vérifiez le compteur sous le résultat. Copiez le texte ou téléchargez un fichier UTF-8. Le navigateur normalise les fins de ligne en LF.

## Pourquoi une tabulation peut donner moins de quatre espaces

Avec une largeur de 4, les taquets se trouvent aux colonnes 4, 8, 12 et ainsi de suite, en comptant depuis zéro. Une tabulation avance jusqu’au taquet suivant. `→` représente une tabulation et `·` une espace.

- `→item` devient `····item`.
- `··→item` devient aussi `····item` car deux colonnes sont déjà occupées.
- Sans restriction à l’indentation, `name→42` devient `name····42`. La tabulation passe de la colonne 4 à la colonne 8.

## Reconvertir les espaces en tabulations

Choisissez **Espaces en tabulations** pour raccourcir les suites d’espaces ordinaires. Avec une largeur de 4, six espaces en début de ligne donnent une tabulation et deux espaces. Une espace isolée entre deux mots reste inchangée. Une nouvelle expansion rétablit les positions, même si la combinaison de caractères peut varier.

Chaque point de code Unicode compte pour une colonne. Un terminal peut afficher autrement les caractères larges, les émojis et les signes combinatoires. L’entrée est traitée comme du texte brut. Avant d’enregistrer, vérifiez les chaînes littérales, les fichiers tabulés et les recettes Makefile, où les tabulations peuvent être significatives.

[Repérez les caractères invisibles](../unicode-invisible-character-checker/) ou [supprimez les espaces superflues](../remove-extra-spaces/) dans un texte.

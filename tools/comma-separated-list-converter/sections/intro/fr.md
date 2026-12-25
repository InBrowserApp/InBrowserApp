## Convertir une colonne en liste de valeurs séparées par des virgules

Collez une colonne de codes produit depuis Excel ou Google Sheets. Choisissez **Un élément par ligne** en entrée et **Virgule (,)** en sortie. Les trois lignes `0012`, `0085` et `0012` donnent alors `0012,0085,0012`. L’ordre, les zéros en début de code et les doublons sont conservés.

Cliquez sur **Intervertir les séparateurs** pour inverser le sens de la conversion sans remplacer le texte d’origine. Pour coller les éléments dans plusieurs cellules d’une même ligne de votre tableur, choisissez **Tabulation** en sortie. Pour intervertir les lignes et les colonnes d’un tableau entier, utilisez l’outil [Transposer un tableau CSV](/fr/tools/csv-transposer/).

## Comment séparer les éléments d’une liste si les noms contiennent des virgules ?

Choisissez **Virgule (,)** en entrée et **Un élément par ligne** en sortie. La liste `"Lee, Sam",Robin` donne deux lignes. La première contient `Lee, Sam` et la seconde, `Robin`. Placez le guillemet ouvrant au tout début du champ. Pour insérer un guillemet double dans une valeur entre guillemets, écrivez-le deux fois, comme dans `"Size ""M"""`.

Avec **Un élément par ligne** en entrée, le convertisseur lit chaque ligne comme du texte brut. Avec les autres séparateurs, il reconnaît les champs entre guillemets et regroupe les lignes dans l’ordre. Si un élément entre guillemets s’étend sur plusieurs lignes, choisissez un séparateur de sortie autre que **Un élément par ligne** pour conserver cet élément dans un seul champ.

## Conserver ou supprimer les éléments vides

Par défaut, le convertisseur supprime les espaces autour de chaque élément et ignore les éléments vides. Pour conserver le champ vide dans `A,,C`, désactivez **Ignorer les éléments vides**. Pour conserver les retraits, désactivez aussi **Supprimer les espaces autour de chaque élément**. Utilisez l’outil [Tri des lignes de texte](/fr/tools/text-line-sorter/) pour trier les lignes ou supprimer les doublons.

Si vous collez du texte provenant d’une source non fiable dans un tableur, appliquez d’abord le format texte brut aux cellules. Certains tableurs interprètent les valeurs commençant par `=` comme des formules.

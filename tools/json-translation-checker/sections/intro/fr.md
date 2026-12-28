## Comparer deux fichiers de langue JSON

Collez le texte original dans le champ de langue source et le texte traduit dans le champ de traduction, ou ouvrez deux fichiers JSON en UTF-8. Sur un petit écran, la source apparaît en premier. Le rapport se met à jour pendant la saisie. Choisissez une catégorie pour filtrer la liste, puis copiez tous les résultats correspondants, y compris ceux au-delà des lignes visibles. Les deux fichiers restent dans votre navigateur.

## Trouver les clés de traduction manquantes

Si la source contient `{"menu":{"save":"Save"}}` et la traduction `{"menu":{}}`, le chemin manquant est `$["menu"]["save"]`. Une clé nommée `menu.save` apparaît sous la forme `$["menu.save"]`. La casse est prise en compte. Les indices des tableaux commencent à zéro. Si un groupe entier manque, le rapport ne le répertorie qu’une fois.

Une clé supplémentaire n’apparaît que dans la traduction. Une traduction vide est une chaîne vide ou ne contenant que des espaces lorsque la source contient du texte. Remplacer une chaîne par un nombre, un objet, un tableau ou `null` en change le type. Les clés en double dans un même objet doivent être corrigées avant la comparaison.

## Vérifier les espaces réservés des messages traduits

Remplacer `Hello, {{name}}!` par `Bonjour, {{nom}} !` change aussi la variable recherchée par l’application. Le vérificateur compare des espaces réservés simples comme `{{name}}`, `{count}` et `{0}`. Ils peuvent changer de place, mais leurs noms, le type d’accolades et le nombre d’occurrences doivent correspondre.

Les modifications ordinaires du texte sont ignorées. Vérifiez séparément la grammaire, les règles de pluriel et les messages ICU complexes. Pour comparer toutes les valeurs, utilisez [JSON Diff Path](/fr/tools/json-diff-path/). Pour les fichiers de traduction bilingues, utilisez le [vérificateur de traductions XLIFF / PO](/fr/tools/xliff-po-translation-checker/).

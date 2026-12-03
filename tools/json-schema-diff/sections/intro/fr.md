## Comparer des versions de JSON Schema avant de modifier une API

Examinez deux versions d’un schéma JSON Schema pour repérer les propriétés devenues obligatoires, les changements de type et les valeurs d’énumération ajoutées ou supprimées. Collez les schémas ou ouvrez des fichiers JSON locaux. La comparaison s’effectue dans votre navigateur.

## Repérer les différences à leur emplacement

Placez la version publiée dans **Avant** et la version envisagée dans **Après**, puis sélectionnez **Comparer les schémas**. Avec **Charger un exemple**, vous verrez un schéma de réponse d’API où `name` devient obligatoire, `id` passe de `integer` à `string` et `archived` est ajouté à l’énumération `status`.

Le résultat indique le JSON Pointer de chaque mot-clé modifié. Par exemple, `/properties/id/type` désigne la déclaration `type` de `id`. Utilisez les groupes pour examiner les propriétés obligatoires, les types ou les valeurs d’énumération. Vous pouvez aussi filtrer sur une partie d’un pointeur. Réordonner les listes de propriétés obligatoires, de types ou de valeurs d’énumération ne change pas le résultat.

## Évaluer les effets sur votre API

La comparaison couvre les propriétés déclarées, les définitions nommées dans `$defs` et `definitions`, et les schémas des éléments de tableau. Elle signale aussi les modifications directes de `$ref`. Pour examiner le contenu d’un fichier référencé séparément, comparez directement les deux versions de ce fichier.

Lorsqu’une propriété devient obligatoire, testez les données qui l’omettent. Si une valeur d’énumération est supprimée, examinez les exemples et les clients qui l’envoient encore. Le rapport couvre les mots-clés affichés. Utilisez un validateur JSON Schema avec des données représentatives pour vérifier les effets combinés du schéma et de ses règles de validation.

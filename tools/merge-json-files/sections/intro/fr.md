## Combiner des fichiers JSON dans l’ordre

Choisissez au moins deux fichiers JSON UTF-8. Chaque fichier doit contenir une valeur JSON complète. Déplacez les fichiers pour définir leur ordre ou triez-les par nom pour placer `part2.json` avant `part10.json`. Vérifiez l’aperçu, puis copiez le résultat ou téléchargez `merged.json`. Le traitement reste dans votre navigateur.

## Fusionner tableaux et objets imbriqués

Pour des pages distinctes d’une réponse d’API, la fusion de `[1, 2]` et `[2, 3]` donne `[1, 2, 2, 3]`. L’ordre et les doublons sont conservés. Les tableaux dans les objets suivent la même règle.

Pour les fichiers de configuration, les objets sont fusionnés clé par clé. Combiner `{"ui":{"theme":"light","size":12}}` avec `{"ui":{"theme":"dark"}}` conserve `size` à 12 et remplace `theme` par `"dark"`. Lorsque les valeurs correspondantes ne sont ni deux tableaux ni deux objets, la dernière l’emporte. Cela inclut `null`, qui remplace la valeur précédente sans supprimer la clé. Vérifiez le nombre de remplacements avant le téléchargement.

## Garder chaque document séparé

Choisissez **un élément de tableau par fichier** pour conserver chaque valeur racine intacte, y compris les chaînes, nombres et types mixtes. Par exemple, `[1, 2]` et `[3]` deviennent `[[1, 2], [3]]`. Les grands identifiants numériques conservent leurs chiffres.

Pour un fichier contenant une valeur JSON par ligne, utilisez d’abord le [convertisseur JSON et JSONL](/fr/tools/json-jsonl-converter/). Pour examiner les changements entre deux versions, utilisez l’[outil de comparaison JSON](/fr/tools/json-diff-path/).

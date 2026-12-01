## Calculer l’écart type et les percentiles

Collez une liste d’observations dans **Jeu de données**. Si vous copiez une colonne de tableur, placez une valeur par ligne pour conserver les séparateurs de milliers. Si les nombres ne contiennent pas de séparateurs de milliers, séparez-les par des espaces ou des points-virgules. Conservez le signe moins des valeurs négatives. Choisissez **Échantillon** ou **Population**, puis saisissez un percentile compris entre 0 et 100.

Prenons les cinq valeurs `2`, `4`, `6`, `8` et `10`. La moyenne et la médiane valent chacune `6`. La variance de l’échantillon vaut `10` et son écart type environ `3,1623`. Si vous sélectionnez **Population**, la variance vaut `8` et l’écart type environ `2,8284`. Le 90e percentile vaut `9,2` dans les deux cas.

## Écart type d’un échantillon ou d’une population

L’écart type mesure la dispersion autour de la moyenne dans les mêmes unités que les données d’origine. La variance est le carré de l’écart type. Pour obtenir la variance de la population, divisez la somme des carrés des écarts à la moyenne par le nombre de valeurs, `n`. Pour estimer cette variance à partir d’un échantillon, divisez par `n − 1`. L’écart type est la racine carrée de la variance. Pour une population réduite à une seule observation, l’écart type est nul. Pour un échantillon, il faut au moins deux observations.

## Comment le percentile est calculé

Le calculateur trie les valeurs et détermine la position `(n − 1) × p/100` en comptant à partir de zéro, où `p` est le percentile demandé. Si la position se situe entre deux valeurs, il applique une interpolation linéaire. Dans l’exemple, le 90e percentile est à la position `3,6`, à 60 % du chemin de `8` à `10`. On obtient ainsi `9,2`. Le minimum, la médiane et le maximum correspondent aux percentiles 0, 50 et 100. D’autres méthodes peuvent donner un résultat différent, surtout quand le jeu de données est petit.

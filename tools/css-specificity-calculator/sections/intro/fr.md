## Calculer et comparer la spécificité des sélecteurs CSS

Collez un sélecteur ou une liste séparée par des virgules pour comparer leurs poids côte à côte. Essayez `#app .link, nav a:hover`. Si vous comparez plusieurs sélecteurs, le poids le plus élevé est mis en évidence. En cas d’égalité, tous les sélecteurs ayant le poids maximal sont signalés.

## Lire les trois composantes du poids

La première compte les sélecteurs d’identifiant. La deuxième compte les sélecteurs de classe, les attributs et les pseudo-classes. La troisième compte les sélecteurs de type et les pseudo-éléments. Comparez les nombres de gauche à droite. Par exemple, `(1, 0, 0)` l’emporte sur `(0, 10, 0)` car la première composante diffère. Le sélecteur universel `*` et les combinateurs ont un poids nul.

## Tenir compte des pseudo-classes fonctionnelles

`:where()` a un poids nul, y compris pour tout ce qui figure entre ses parenthèses. `:is()`, `:not()` et `:has()` prennent le poids du sélecteur le plus spécifique dans leur liste d’arguments. `:nth-child()` et `:nth-last-child()` comptent la pseudo-classe elle-même, à laquelle s’ajoute le poids le plus élevé de la liste `of` si elle est présente. Pour un sélecteur imbriqué comme `& .link`, remplacez `&` par la liste parente entre les parenthèses de `:is()`. Par exemple, utilisez `:is(#app, .panel) .link` pour une règle imbriquée sous `#app, .panel`.

## Situer la spécificité dans la cascade

La spécificité départage les sélecteurs qui correspondent au même élément lorsque les déclarations ont la même origine, la même importance et la même couche de cascade. La proximité de la racine de portée et l’ordre d’apparition peuvent trancher en cas d’égalité. Les outils de développement du navigateur permettent de voir toute la cascade d’un élément, y compris les styles en ligne.

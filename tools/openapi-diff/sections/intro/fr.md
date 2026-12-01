## Comparer deux spécifications OpenAPI

Collez ou ouvrez l’ancienne version dans **Spécification de référence** et la version plus récente dans **Nouvelle spécification**, puis choisissez **Comparer les spécifications**. Vous pouvez comparer un document OpenAPI en YAML avec un document en JSON. Si les versions sont dans le mauvais ordre, choisissez **Inverser les versions**. Les deux documents sont traités dans votre navigateur.

## Examiner un changement en contexte

Choisissez **Utiliser les exemples**, puis lancez la comparaison. La deuxième version ajoute `POST /books` et modifie le schéma réutilisable `Book`. Filtrez les résultats par **Ajouts**, **Suppressions** ou **Modifications**, ou recherchez le nom d’un point de terminaison ou d’un composant. Ouvrez un résultat pour comparer les valeurs côte à côte.

## Lire les différences de structure

La comparaison ignore les espaces et l’ordre des clés dans les objets. L’ordre des éléments dans les listes est pris en compte. Les modifications des descriptions ou des exemples apparaissent à côté des changements du contrat d’API. Lorsqu’un schéma partagé change, la différence figure sous **Composants**. Examinez les opérations qui l’utilisent pour évaluer les conséquences pour les clients de l’API.

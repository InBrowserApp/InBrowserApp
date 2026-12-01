## Ouvrir un schéma GraphQL

Collez un schéma GraphQL écrit en SDL (Schema Definition Language), ouvrez un fichier de schéma ou importez un résultat d’introspection GraphQL en JSON. Choisissez **Explorer le schéma** pour parcourir les types et les directives personnalisées. Vous pouvez ainsi consulter un schéma enregistré, même si l’API est inaccessible depuis le navigateur.

## Passer d’un champ à son type

Choisissez **Ouvrir l’exemple**, puis ouvrez **Racine des requêtes**. Repérez le champ `book`, vérifiez son argument obligatoire `id: ID!` et sélectionnez `Book` pour afficher les champs que vous pouvez demander. Un `!` final indique que le type n’admet pas la valeur nulle. Les crochets, comme dans `[Book!]!`, indiquent une liste. La position des points d’exclamation permet de savoir si la liste ou ses éléments peuvent être nuls.

## Lire un résultat d’introspection en JSON

Ouvrez le résultat d’introspection enregistré depuis votre client GraphQL. L’explorateur accepte un objet JSON avec `__schema` ou une réponse avec `data.__schema`. Une requête GraphQL ordinaire renvoie les données demandées. Utilisez la fonction d’export du schéma de votre client ou une requête d’introspection pour obtenir un fichier qui décrit l’API.

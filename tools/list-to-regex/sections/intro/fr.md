## Transformer une colonne de texte en regex

Collez une valeur par ligne depuis une feuille de calcul, une liste de mots-clés ou un rapport. Le générateur traite chaque entrée comme du texte littéral. Il ignore les lignes vides, supprime les doublons exacts et conserve les différences de casse. Désactivez la suppression des espaces si ceux placés au début ou à la fin comptent. La liste reste dans votre navigateur.

Utilisez cet outil pour filtrer un rapport sur plusieurs pages de destination, trouver plusieurs identifiants de produits ou regrouper les variantes orthographiques d’une marque. Pour une seule ligne séparée par des virgules, utilisez d’abord le [convertisseur de liste](../comma-separated-list-converter/) afin de placer chaque entrée sur sa propre ligne.

## Fonctionnement du motif

Essayez l’exemple avec `v1.2`, `C++` et `A|B`. La recherche de valeurs entières produit `^(?:v1\.2|C\+\+|A\|B)$`. Les barres verticales non échappées séparent les alternatives. Les barres obliques inverses rendent littéraux le point, les signes plus et la barre dans `A|B`. Le groupe non capturant applique les deux ancres à toutes les alternatives.

- **Valeur entière** utilise `^` et `$`. Le motif correspond à `v1.2`, mais pas à `v1x2` ni à `v1.20`.
- **Contient** omet les deux ancres pour trouver `C++` dans `Learn C++ today`.
- **Commence par** conserve seulement `^`. Utilisez cette option pour les préfixes de chemin comme `/shop/`.
- **Se termine par** conserve seulement `$`. Utilisez cette option pour les extensions comme `.pdf`.

Les entrées les plus longues viennent en premier afin qu’une recherche de `cat` et `catalog` puisse trouver tout `catalog`. La longueur du motif compte les unités de code UTF-16, y compris les caractères d’échappement et les ancres.

## Où coller le résultat

Copiez le motif dans un champ de regex ou dans le [testeur de regex](../regex-tester-replacer/). Le résultat ne contient ni barres obliques autour du motif ni indicateurs. Pour rechercher des sous-chaînes, choisissez une opération de recherche dans l’outil de destination. Un outil qui compare toujours le champ entier exige toujours une correspondance complète. La sensibilité à la casse et le comportement sur plusieurs lignes dépendent de l’outil de destination.

Si vous intégrez le motif dans une chaîne entre guillemets dans du code source, suivez les règles d’échappement de ce langage. Par exemple, un point littéral s’écrit `\.` dans un champ de regex et `"\\."` dans une chaîne JSON. Certains services limitent la longueur des motifs : si une longue liste est refusée, essayez un lot plus petit.

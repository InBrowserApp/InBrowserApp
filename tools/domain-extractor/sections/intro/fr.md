## Extraire les domaines d’une colonne d’URL

Collez une adresse web par ligne depuis un tableur, une liste de favoris ou un rapport. L’outil retire le protocole, les identifiants, le port, le chemin, la requête et le fragment. Il conserve la première occurrence de chaque domaine dans l’ordre d’origine. Copiez les résultats dans une nouvelle colonne ou téléchargez un fichier texte brut.

Par exemple, `https://shop.example.co.uk/cart?id=42` et `www.example.co.uk` donnent un seul résultat : `example.co.uk`. En conservant les sous-domaines, vous obtenez deux noms d’hôte : `shop.example.co.uk` et `www.example.co.uk`. Désactivez la suppression des doublons pour conserver les occurrences répétées.

## Qu’est-ce qui constitue un domaine ?

Par défaut, le résultat est le domaine enregistrable, parfois appelé domaine racine. Il comprend le suffixe public et le libellé situé juste à sa gauche. Ne garder que les deux dernières parties d’un nom d’hôte donnerait `co.uk` pour tous les sites sous ce suffixe.

La Public Suffix List intégrée comprend aussi des suffixes privés. Ainsi, `alice.github.io` et `bob.github.io` restent deux sites distincts. Les résultats sont en minuscules. Les noms internationaux utilisent le [Punycode](/fr/tools/unicode-punycode-converter/) ASCII : `bücher.de` devient `xn--bcher-kva.de`.

## Pourquoi y a-t-il moins de résultats que de lignes ?

L’outil accepte les liens HTTP et HTTPS, les adresses commençant par `//` et les noms d’hôte seuls, avec un chemin facultatif. Il ignore les lignes vides, adresses e-mail et IP, noms d’hôte invalides, suffixes sans nom de site et suffixes absents de la liste intégrée. Aucun espace réservé n’est laissé pour ces lignes, même si la suppression des doublons est désactivée. Le traitement reste dans votre navigateur et ne vérifie pas l’existence des sites.

Pour les liens intégrés à des paragraphes, commencez par [extraire les URL du texte](/fr/tools/url-extractor/). Pour le code source d’une page, utilisez l’[extracteur de liens HTML](/fr/tools/html-link-extractor/).

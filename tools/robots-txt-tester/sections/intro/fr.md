## Googlebot peut-il explorer cette URL ?

Collez les règles du fichier `/robots.txt` du site, saisissez une URL complète ou un chemin comme `/shop/item`, puis choisissez un nom de robot. Le résultat se met à jour pendant la saisie. Le numéro de ligne indique la règle qui détermine le résultat. Pour créer un fichier, ouvrez le [générateur robots.txt](../robots-txt-generator/).

Le testeur applique les règles fournies au chemin et à la chaîne de requête. Il ignore les fragments comme `#reviews`. Il ne contacte pas le site, ne vérifie pas les réponses HTTP et ne vérifie pas que le fichier appartient à cet hôte. En production, le schéma, l’hôte et le port doivent correspondre.

## Quelle règle s’applique ?

Le testeur combine les groupes ayant le même jeton d’agent utilisateur, sans tenir compte de la casse. Il utilise le groupe `*` uniquement en l’absence de groupe correspondant exactement. Testez un jeton de produit comme `Googlebot` ou `Bingbot`, plutôt que la chaîne complète d’agent utilisateur d’un navigateur. Certains robots peuvent utiliser des alias ou d’autres groupes de secours.

Les chemins respectent la casse. Le motif correspondant le plus long prévaut ; en cas d’égalité, `Allow` l’emporte. Par exemple, `Disallow: /shop/` bloque `/shop/item`, mais `Allow: /shop/public/` permet à un robot de consulter `/shop/public/catalog`. Un `Disallow:` vide n’impose aucune restriction.

Un astérisque correspond à zéro caractère ou plus. Un signe dollar final marque la fin. Ainsi, `Disallow: /*.pdf$` bloque `/guide.pdf`, mais ne correspond pas à `/guide.pdf?v=2`. Le testeur accepte jusqu’à 500 Kio et évalue `User-agent`, `Allow` et `Disallow`. Les autres champs comme `Sitemap` ne déterminent pas l’accès à l’exploration.

## Une page bloquée peut-elle apparaître dans les résultats de recherche ?

Oui. Les moteurs de recherche peuvent découvrir son URL par des liens. Un robot bloqué par robots.txt ne peut généralement pas lire la directive `noindex` d’une page. Utilisez une authentification pour protéger les contenus privés. Pour les règles de correspondance, consultez la [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) et les [exemples de Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).

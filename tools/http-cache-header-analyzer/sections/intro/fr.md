## Analyser les en-têtes de cache HTTP

Dans l’onglet Réseau des outils de développement de votre navigateur, copiez les en-têtes de réponse d’une requête. Vous pouvez aussi utiliser la sortie de `curl -I` pour une URL dont le serveur traite HEAD et GET de manière cohérente. Collez un en-tête par ligne. La ligne de statut HTTP est facultative. Si le texte contient plusieurs réponses HTTP successives, l’analyse porte sur la dernière. Le texte est traité dans votre navigateur.

## Comparer la durée de fraîcheur dans le navigateur et le CDN

Avec `Cache-Control: public, max-age=300, s-maxage=3600`, la réponse reste fraîche pendant cinq minutes dans le cache du navigateur. Dans un cache partagé, comme un CDN ou un proxy, elle reste fraîche pendant une heure, car `s-maxage` y est prioritaire. Si aucune de ces deux directives ne s’applique, l’analyseur calcule l’écart entre `Expires` et `Date` lorsque ces en-têtes sont disponibles.

Cette durée est comptée à partir de l’origine, si bien qu’une partie peut déjà s’être écoulée lorsque vous recevez la réponse. Consultez `Age` pour connaître l’âge déclaré par un cache en amont. Les en-têtes décrivent une politique de cache. Pour savoir si votre CDN a servi la réponse depuis son cache, consultez ses en-têtes de réponse ou ses journaux. La méthode de requête, le statut de la réponse, l’autorisation et la configuration du CDN peuvent aussi influer sur le stockage.

## Comprendre le stockage et la revalidation

`no-store` demande aux caches de ne pas stocker la réponse. `private` réserve le stockage au cache de l’utilisateur. `no-cache` demande de vérifier la réponse avant de la réutiliser. Un cache peut utiliser `ETag` ou `Last-Modified` pour effectuer cette vérification à l’aide d’une requête conditionnelle. Si le contenu est inchangé, le serveur peut renvoyer `304 Not Modified`. Lorsque `private` ou `no-cache` précise des champs entre guillemets, les caches qui prennent en charge cette syntaxe peuvent les omettre. L’analyseur décrit la réponse avec tous ses champs.

`Vary` indique quels en-têtes de requête distinguent les variantes d’une réponse. Par exemple, `Vary: Accept-Encoding` sépare les réponses selon les encodages acceptés par le client. Avec `Vary: *`, les valeurs des en-têtes d’une requête ultérieure ne permettent pas de sélectionner une réponse stockée. Consultez le [guide MDN de la mise en cache HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) et le [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).

## Convertir les paramètres URL en JSON

Collez une chaîne de requête, un corps de formulaire encodé en `application/x-www-form-urlencoded` ou une URL HTTP ou HTTPS complète. Le résultat se met à jour pendant la saisie. Seule la requête est convertie. L’adresse de la page et tout fragment après `#` sont exclus. La conversion se fait dans votre navigateur, sans ouvrir l’URL ni envoyer les données.

Par exemple, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` devient `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. C’est utile pour reproduire une requête API ou vérifier un filtre qui accepte plusieurs valeurs.

- Un signe plus représente un espace. Utilisez `%2B` pour un plus littéral, `%26` pour une esperluette dans une valeur et `%23` pour un dièse. Les valeurs sont décodées une fois en UTF-8.
- Une clé sans valeur, comme `flag` ou `flag=`, produit une chaîne vide. Les nombres et les booléens restent du texte : les identifiants comme `007` conservent donc leurs zéros initiaux.
- Les clés répétées forment des tableaux dans l’ordre des valeurs. Les crochets et les points font partie de la clé. Par exemple, `item[]=a&item[]=b` produit `{"item[]":["a","b"]}`.

## Reconvertir JSON en chaîne de requête

Utilisez « Inverser » pour placer le résultat dans le champ de saisie, ou inversez le sens avant de coller du JSON. Saisissez un objet plat comme `{"active":true,"id":[7,8]}`. Le résultat est `active=true&id=7&id=8`, sans point d’interrogation initial. Utilisez le [constructeur d’URL](../url-parser-builder/) pour l’associer à une adresse de page.

Les tableaux deviennent des paramètres répétés. Les objets imbriqués, les valeurs nulles et les tableaux vides n’ont pas de représentation standard unique dans un formulaire. Choisissez le format attendu par votre API avant de les convertir. Pour une chaîne JSON intégrée à un paramètre, utilisez plutôt l’[encodeur de composants URL](../url-component-encoder-decoder/).

## Que change un aller-retour ?

Une valeur unique devient une chaîne, même si elle était initialement un nombre ou un tableau à un élément. Les valeurs de même clé sont regroupées et les espaces sont écrits `+`. L’écriture et l’ordre des paramètres peuvent changer. Conservez l’URL d’origine si un service exige une correspondance exacte, par exemple pour un lien de téléchargement signé.

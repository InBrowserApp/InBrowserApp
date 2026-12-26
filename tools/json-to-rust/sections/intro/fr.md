## Générer des structures Rust à partir de JSON

Collez une réponse d’API ou ouvrez un fichier JSON UTF-8. Choisissez un nom de type racine, puis copiez le code Rust ou téléchargez un fichier `.rs`. Le générateur fonctionne localement. Les valeurs d’exemple ne figurent pas dans le code, mais les clés d’origine sont incluses.

Pour `{"userId":42,"active":true}`, la structure contient les champs `user_id: i64` et `active: bool`. L’attribut `#[serde(rename = "userId")]` conserve la clé JSON. Les objets imbriqués reçoivent leurs propres structures.

## Désérialiser une réponse avec Serde

Dans votre projet Cargo, exécutez `cargo add serde --features derive` et `cargo add serde_json`. Avec le nom racine par défaut, utilisez `serde_json::from_str::<Response>(text)` pour analyser une chaîne JSON. Gérez le `Result` retourné dans votre application.

Pour un tableau de premier niveau, `Response` est un alias de type pour `Vec`. Dans `[{"id":1,"name":"Ada"},{"id":2}]`, le second élément omet le nom. Le champ devient `Option<String>`. Les valeurs absentes et null sont toutes deux désérialisées en `None`, qui est sérialisé en `null` par défaut.

## Vérifier les types déduits

Les entiers utilisent `i64` ou `u64` si possible. Les nombres à virgule flottante utilisent `f64`, qui peut arrondir les décimales. Les types mixtes, tableaux vides et champs vus uniquement comme null peuvent nécessiter `serde_json::Value`. Les très grands nombres peuvent perdre en précision ou dépasser la plage de l’analyseur. Vérifiez d’autres exemples avant de vous fier aux types générés. Si le JSON ne s’analyse pas, examinez-le avec le [formateur JSON](../json-formatter/).

## Générer des classes de données Kotlin à partir de JSON

Collez un objet ou un tableau JSON, ou ouvrez un fichier UTF-8. Choisissez un nom de type racine, puis copiez le code Kotlin ou téléchargez le fichier `.kt`. Le générateur fonctionne dans votre navigateur. Le code contient les noms des propriétés : vérifiez-les avant de le partager.

Pour `{"user_id":42,"active":true}`, le générateur crée une classe de données `@Serializable` avec `val userId: Long` et `val active: Boolean`. L’annotation `@SerialName("user_id")` conserve la clé JSON. Les objets imbriqués obtiennent leurs propres classes.

## Décoder une réponse d’API

Activez le plugin de compilation Kotlin serialization et ajoutez la bibliothèque `kotlinx-serialization-json`. Avec le nom de type par défaut et votre chaîne JSON dans `text`, utilisez cette expression dans votre application.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Pour un tableau à la racine, `Response` est un alias de type pour une liste. Dans `[{"id":1,"name":"Ada"},{"id":2}]`, le second enregistrement omet le nom : la classe des éléments utilise donc `val name: String? = null`. Si la clé est présente dans tous les enregistrements mais que certaines valeurs sont null, la propriété est nullable sans valeur par défaut.

## Vérifier les types déduits

Un exemple ne prouve pas quels champs sont obligatoires. Les chaînes restent des chaînes, y compris les dates. Les entiers représentables sur 64 bits signés utilisent `Long`. Les nombres décimaux peuvent utiliser `Double`, qui peut les arrondir. Vérifiez la précision avant d’utiliser le code pour des montants monétaires. Les tableaux vides, les types mixtes et les nombres hors des plages prises en charge peuvent nécessiter `JsonElement`.

Utilisez le [générateur de schéma JSON](../json-schema-generator/) pour décrire les données séparément ou [générez des classes Java](../json-to-java/) pour Jackson.

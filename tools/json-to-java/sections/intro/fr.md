## Générer des classes Java depuis une réponse d’API

Collez un objet ou tableau JSON, ou ouvrez un fichier UTF-8. Définissez le nom de la classe publique, puis copiez le code ou téléchargez le fichier `.java` correspondant. Le traitement reste dans votre navigateur. Le code contient noms de propriétés et types déduits : vérifiez-les avant de le partager.

Par exemple, `{"user_id":42,"active":true}` produit les champs publics `Long userId` et `Boolean active`. L’annotation Jackson `@JsonProperty("user_id")` associe la clé d’origine au champ Java. Les objets imbriqués deviennent des classes statiques dans le même fichier.

## Lire le JSON avec Jackson

Ajoutez Jackson Databind 2.x à votre projet. Avec le nom de classe par défaut et une chaîne nommée `json`, utilisez ceci dans une méthode qui gère `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Un tableau de premier niveau génère une sous-classe de `ArrayList`. Pour `[{"id":1,"name":"Ada"},{"id":2}]`, les deux enregistrements contribuent à la classe d’élément. Le `name` du second élément est null. Les champs absents et les valeurs null explicites peuvent avoir la même valeur Java.

## Vérifier les types déduits

Les chaînes restent des chaînes, y compris dates et identifiants avec zéros initiaux. Les entiers utilisent `Long` ou `BigInteger`, les décimaux `BigDecimal`. Les tableaux vides, champs uniquement null et types mixtes peuvent nécessiter `JsonNode`. Vérifiez-les avec la documentation de votre API. Les noms de propriétés vides ne sont pas pris en charge.

Un exemple ne prouve pas quels champs sont obligatoires. Utilisez le [générateur JSON Schema](../json-schema-generator/) pour décrire séparément la structure ou [générez des types TypeScript](../json-to-typescript-zod/) pour un client web.

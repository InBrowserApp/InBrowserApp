## Générer des modèles Dart pour Flutter

Collez une réponse API ou ouvrez un fichier JSON UTF-8. Définissez le nom du type racine, puis copiez le code dans votre projet ou téléchargez le fichier `.dart`. Le générateur fonctionne localement et conserve les clés JSON d’origine dans le code. Vérifiez les clés avant de le partager.

Pour `{"user_id":42,"active":true}`, la classe contient les champs final `int userId` et `bool active`. La factory `fromJson` lit `user_id` et `toJson` écrit la même clé. Les objets imbriqués ont leurs propres classes.

## Décoder et encoder une réponse

Le code Dart 3 généré utilise `dart:convert`. Il fonctionne sans installer de paquets ni lancer de compilation. Avec le nom par défaut et une chaîne JSON dans `text`, appelez ces fonctions dans votre application.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Pour `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` est un alias de `List<ResponseItem>`. Le second élément n’a pas de nom, donc `name` devient `String?`. Un champ absent peut être réécrit sous forme de `null`.

## Vérifier les types déduits

Un exemple ne permet pas de prévoir toutes les réponses possibles d’une API. Les chaînes restent des chaînes, y compris les dates. Les listes vides et les valeurs incompatibles peuvent donner `Object?`. Vérifiez les grands identifiants et les montants décimaux : le décodage JSON peut perdre en précision, surtout sur le Web. Envisagez d’envoyer les identifiants sous forme de chaînes.

Vérifiez d’autres exemples avec le [formateur JSON](../json-formatter/) ou décrivez la structure attendue avec le [générateur de schéma JSON](../json-schema-generator/).

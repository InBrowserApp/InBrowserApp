## Générer des structures Swift à partir de JSON

Collez un objet ou tableau JSON, ou ouvrez un fichier UTF-8. Définissez le nom du type racine et copiez le code dans Xcode ou téléchargez le fichier `.swift`. Le générateur fonctionne dans votre navigateur. Il inclut les clés JSON dans le code : vérifiez-les avant de le partager.

Pour `{"user_id":42,"active":true}`, la structure générée contient `let userId: Int64` et `let active: Bool`. Une énumération `CodingKeys` associe `userId` à `"user_id"`. Utilisez la stratégie de décodage des clés par défaut pour appliquer ces correspondances aux clés d’origine.

## Décoder une réponse API

Avec le nom par défaut et votre JSON dans une valeur Foundation `Data` nommée `data`, décodez-le dans une fonction qui peut lever une erreur.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Pour `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` est un alias de type pour un tableau. Le second élément n’a pas de nom : sa structure utilise donc `let name: String?`. Une clé absente comme une valeur `null` explicite sont décodées en `nil`. Un nouvel encodage du modèle peut omettre ces clés.

## Vérifier les types déduits

Un exemple ne prouve pas qu’un champ est toujours présent. Les dates restent des chaînes. Les entiers signés sur 64 bits utilisent `Int64`. Les nombres décimaux peuvent être arrondis lors du décodage en `Double`. Vérifiez les montants et les grands identifiants par rapport au contrat de l’API. Les tableaux vides, les valeurs mixtes et les champs contenant uniquement null peuvent utiliser le type `JSONValue` inclus. Les très grands nombres peuvent dépasser les limites du décodeur.

Utilisez le [générateur de schéma JSON](../json-schema-generator/) pour décrire séparément la réponse ou [générez des classes de données Kotlin](../json-to-kotlin/) pour un client Android.

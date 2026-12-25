## Générer des classes C# depuis une réponse JSON

Collez un objet ou tableau JSON, ou ouvrez un fichier JSON UTF-8. Choisissez le nom de la classe racine, puis copiez le code ou téléchargez `Models.cs`. La génération fonctionne dans votre navigateur. Les noms des propriétés apparaissent dans le code source : vérifiez-les avant de le partager.

Par exemple, `{"user_id":42,"isActive":true}` produit une propriété `long` nommée `UserId` et une propriété `bool` nommée `IsActive`. Les attributs `JsonPropertyName` conservent les clés JSON d’origine même lorsque les noms C# doivent changer.

## Lire les données avec System.Text.Json

Ajoutez le fichier généré à un projet .NET 8. Avec le nom de classe par défaut et une chaîne nommée `json`, désérialisez-la ainsi :

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Un tableau de premier niveau génère une classe de collection. Pour `[{"id":1,"name":"Ada"},{"id":2}]`, le générateur vérifie les deux enregistrements et rend `Name` nullable car le second l’omet. Une propriété absente et une valeur null explicite peuvent toutes deux devenir null en C#.

## Vérifier les types déduits

Les chaînes restent des chaînes, y compris les dates et identifiants avec zéros initiaux. Les entiers ordinaires utilisent `long` et les nombres fractionnaires courants `decimal`. Les tableaux vides, champs uniquement null, valeurs incompatibles et nombres hors de la précision prise en charge peuvent produire `JsonElement`. Vérifiez ces champs avec la documentation API.

Un exemple ne détermine pas tous les champs obligatoires ni les valeurs futures. Testez davantage de réponses avant de vous fier au modèle. Utilisez le [générateur JSON Schema](../json-schema-generator/) pour décrire les données séparément ou [JSON vers TypeScript](../json-to-typescript-zod/) pour un client web.

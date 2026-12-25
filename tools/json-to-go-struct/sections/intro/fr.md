## Générer une struct Go à partir de JSON

Collez un objet ou tableau JSON, ou ouvrez un fichier local. Choisissez un nom de type exporté comme `User`. Copiez la déclaration dans votre package ou téléchargez un fichier source Go complet et ajustez son nom de package. Le traitement reste dans votre navigateur.

Par exemple, `{"user_id":42,"active":true}` génère ces champs. Les tags conservent les clés JSON d’origine lorsque Go lit les données.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Comment sont traités les tableaux et champs manquants ?

Le générateur examine tous les éléments du tableau et combine les champs des objets. Les objets imbriqués utilisent des structs en ligne. Un champ absent ou parfois null reçoit un pointeur si son type est connu. Les champs absents reçoivent aussi `omitempty`. Lors du décodage dans une nouvelle struct, les valeurs absentes et null peuvent toutes deux devenir nil.

Les nombres utilisent `json.Number` pour préserver la précision des grands identifiants. Importez `encoding/json` et appelez `Int64()` ou `Float64()` selon le besoin, en vérifiant l’erreur. Les chaînes, y compris les dates, restent des chaînes.

## Que faut-il vérifier ?

Les tableaux vides, types mixtes et exemples uniquement null laissent certains types inconnus : le code utilise alors `any` (Go 1.18 ou ultérieur). Les objets dont les clés ne peuvent pas être représentées dans des tags, par exemple celles contenant des virgules, utilisent `map[string]any`. Pour les nombres dans `any`, utilisez `Decoder.UseNumber()` afin d’éviter les arrondis.

Vérifiez les types déduits par rapport au contrat de votre API. Un exemple ne garantit pas quels champs sont obligatoires. Utilisez le [générateur JSON Schema](/fr/tools/json-schema-generator/) pour explorer un schéma.

## Generare classi C# da una risposta JSON

Incolla un oggetto o array JSON oppure apri un file JSON UTF-8. Scegli il nome della classe radice, poi copia il codice o scarica `Models.cs`. La generazione avviene nel browser. I nomi delle proprietà compaiono nel sorgente, quindi controllali prima di condividerlo.

Per esempio, `{"user_id":42,"isActive":true}` produce una proprietà `long` chiamata `UserId` e una proprietà `bool` chiamata `IsActive`. Gli attributi `JsonPropertyName` mantengono le chiavi JSON originali anche quando i nomi C# devono cambiare.

## Leggere i dati con System.Text.Json

Aggiungi il file generato a un progetto .NET 8. Con il nome di classe predefinito e una stringa chiamata `json`, deserializzala così:

```csharp
var result = System.Text.Json.JsonSerializer.Deserialize<Response>(json);
```

Un array di primo livello genera una classe di raccolta. Per `[{"id":1,"name":"Ada"},{"id":2}]`, il generatore controlla entrambi i record e rende `Name` nullable perché il secondo lo omette. Una proprietà mancante e un null esplicito possono entrambi diventare null in C#.

## Controllare i tipi dedotti

Le stringhe rimangono stringhe, incluse date e identificativi con zeri iniziali. Gli interi ordinari usano `long` e i numeri frazionari comuni `decimal`. Array vuoti, campi con soli null, valori incompatibili e numeri oltre la precisione supportata possono produrre `JsonElement`. Controlla questi campi rispetto alla documentazione API.

Un esempio non stabilisce tutti i campi obbligatori o i valori futuri. Prova altre risposte prima di affidarti al modello. Usa il [generatore JSON Schema](../json-schema-generator/) per descrivere separatamente i dati o [JSON in TypeScript](../json-to-typescript-zod/) per un client web.

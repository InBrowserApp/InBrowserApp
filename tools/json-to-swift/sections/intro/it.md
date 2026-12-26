## Generare struct Swift da JSON

Incolla un oggetto o array JSON oppure apri un file UTF-8. Imposta il nome del tipo radice e copia il codice in Xcode o scarica il file `.swift`. Il generatore funziona nel browser. Include le chiavi JSON nel codice: controllale prima di condividerlo.

Per `{"user_id":42,"active":true}`, la struct generata contiene `let userId: Int64` e `let active: Bool`. Un enum `CodingKeys` associa `userId` a `"user_id"`. Usa la strategia predefinita di decodifica delle chiavi affinché queste associazioni si applichino alle chiavi originali.

## Decodificare una risposta API

Con il nome predefinito e il JSON in un valore Foundation `Data` chiamato `data`, decodificalo in una funzione che può generare errori.

```swift
import Foundation

let response = try JSONDecoder().decode(Response.self, from: data)
```

Per `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` è un alias di tipo per un array. Il secondo elemento non ha un nome, quindi la struct usa `let name: String?`. Sia una chiave mancante sia un `null` esplicito vengono decodificati come `nil`. Ricodificando il modello, queste chiavi possono essere omesse.

## Controllare i tipi dedotti

Un esempio non può dimostrare che un campo sia sempre presente. Le date restano stringhe. Gli interi con segno a 64 bit usano `Int64`. I numeri decimali possono essere arrotondati durante la decodifica come `Double`. Verifica importi e identificativi grandi rispetto al contratto API. Array vuoti, valori misti e campi con soli null possono usare il tipo `JSONValue` incluso. Numeri molto grandi possono superare i limiti del decoder.

Usa il [generatore di schema JSON](../json-schema-generator/) per descrivere separatamente la risposta oppure [genera classi dati Kotlin](../json-to-kotlin/) per un client Android.

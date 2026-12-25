## Generare una struct Go da JSON

Incolla un oggetto o array JSON oppure apri un file locale. Scegli un nome di tipo esportato come `User`. Copia la dichiarazione nel tuo package oppure scarica un file sorgente Go completo e modifica il nome del package. L’elaborazione rimane nel browser.

Per esempio, `{"user_id":42,"active":true}` genera questi campi. I tag mantengono le chiavi JSON originali quando Go legge i dati.

```go
type User struct {
    UserID json.Number `json:"user_id"`
    Active bool `json:"active"`
}
```

## Come vengono gestiti array e campi mancanti?

Il generatore esamina tutti gli elementi degli array e combina i campi degli oggetti. Gli oggetti annidati usano struct inline. Un campo mancante o talvolta null riceve un puntatore se il tipo è noto. I campi mancanti ricevono anche `omitempty`. Decodificando in una nuova struct, sia i valori mancanti sia null possono diventare nil.

I numeri usano `json.Number` per mantenere precisi gli ID grandi. Importa `encoding/json` e chiama `Int64()` o `Float64()` secondo necessità, controllando l’errore. Le stringhe, incluse le date, rimangono stringhe.

## Cosa controllare?

Array vuoti, tipi misti e campioni con soli null lasciano alcuni tipi sconosciuti, quindi il codice usa `any` (Go 1.18 o successivo). Gli oggetti con chiavi non rappresentabili nei tag, come quelle contenenti virgole, usano `map[string]any`. Per i numeri dentro `any`, usa `Decoder.UseNumber()` per evitare arrotondamenti.

Confronta i tipi dedotti con il contratto della tua API. Un esempio non garantisce quali campi siano obbligatori. Usa il [generatore JSON Schema](/it/tools/json-schema-generator/) per esplorare uno schema.

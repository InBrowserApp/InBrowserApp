## Generare struct Rust da JSON

Incolla una risposta API o apri un file JSON UTF-8. Scegli un nome per il tipo radice, poi copia il codice Rust o scarica un file `.rs`. Il generatore funziona localmente. I valori di esempio non compaiono nel codice, ma le chiavi originali sono incluse.

Per `{"userId":42,"active":true}`, la struct ha i campi `user_id: i64` e `active: bool`. L’attributo `#[serde(rename = "userId")]` conserva la chiave JSON. Gli oggetti annidati ricevono struct proprie.

## Deserializzare una risposta con Serde

Nel progetto Cargo esegui `cargo add serde --features derive` e `cargo add serde_json`. Con il nome radice predefinito, usa `serde_json::from_str::<Response>(text)` per analizzare una stringa JSON. Gestisci il `Result` restituito nell’applicazione.

Per un array di primo livello, `Response` è un alias di tipo per `Vec`. In `[{"id":1,"name":"Ada"},{"id":2}]`, il secondo elemento omette il nome. Il campo diventa `Option<String>`. Valori mancanti e null vengono entrambi deserializzati in `None`, che per impostazione predefinita viene serializzato come `null`.

## Controllare i tipi dedotti

Gli interi usano `i64` o `u64` quando possibile. I valori in virgola mobile usano `f64`, che può arrotondare i decimali. Tipi misti, array vuoti e campi osservati solo come null possono richiedere `serde_json::Value`. Numeri molto grandi possono perdere precisione o superare l’intervallo del parser. Controlla altri esempi prima di affidarti ai tipi generati. Se il JSON non viene analizzato, esaminalo con il [formattatore JSON](../json-formatter/).

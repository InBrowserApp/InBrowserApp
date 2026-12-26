## Generare data class Kotlin da JSON

Incolla un oggetto o array JSON oppure apri un file UTF-8. Scegli il nome del tipo radice, poi copia il codice Kotlin o scarica il file `.kt`. Il generatore viene eseguito nel browser. Il codice include i nomi delle proprietà: controllali prima di condividerlo.

Per `{"user_id":42,"active":true}`, il generatore crea una data class `@Serializable` con `val userId: Long` e `val active: Boolean`. L’annotazione `@SerialName("user_id")` mantiene invariata la chiave JSON. Gli oggetti annidati ricevono classi proprie.

## Decodificare una risposta API

Attiva il plugin del compilatore Kotlin serialization e aggiungi la libreria `kotlinx-serialization-json`. Con il nome del tipo predefinito e la stringa JSON in `text`, usa questa espressione nella tua applicazione.

```kotlin
kotlinx.serialization.json.Json.decodeFromString<Response>(text)
```

Per un array al livello principale, `Response` è un alias di tipo per una lista. In `[{"id":1,"name":"Ada"},{"id":2}]`, il secondo record omette il nome, quindi la classe degli elementi usa `val name: String? = null`. Se invece la chiave è presente in ogni record ma alcuni valori sono null, la proprietà è nullable senza un valore predefinito.

## Controllare i tipi dedotti

Un esempio non può dimostrare quali campi siano obbligatori. Le stringhe restano stringhe, incluse le date. Gli interi rappresentabili in 64 bit con segno usano `Long`. I valori decimali possono usare `Double`, che può arrotondare i numeri. Verifica la precisione prima di usare il codice per importi monetari. Array vuoti, tipi misti e numeri fuori dagli intervalli supportati possono richiedere `JsonElement`.

Usa il [generatore di schemi JSON](../json-schema-generator/) per descrivere i dati separatamente o [genera classi Java](../json-to-java/) per Jackson.

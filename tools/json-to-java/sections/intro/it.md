## Generare classi Java da una risposta API

Incolla un oggetto o array JSON oppure apri un file UTF-8. Imposta il nome della classe pubblica, poi copia il codice o scarica il file `.java` corrispondente. L’elaborazione rimane nel browser. Il codice include nomi delle proprietà e tipi dedotti, quindi controllali prima di condividerlo.

Per esempio, `{"user_id":42,"active":true}` produce i campi pubblici `Long userId` e `Boolean active`. L’annotazione Jackson `@JsonProperty("user_id")` associa la chiave originale al campo Java. Gli oggetti annidati diventano classi statiche nello stesso file.

## Leggere JSON con Jackson

Aggiungi Jackson Databind 2.x al progetto. Con il nome di classe predefinito e una stringa chiamata `json`, usa questo codice in un metodo che gestisce `IOException`.

```java
var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
Response data = mapper.readValue(json, Response.class);
```

Un array di primo livello genera una sottoclasse di `ArrayList`. Per `[{"id":1,"name":"Ada"},{"id":2}]`, entrambi i record contribuiscono alla classe degli elementi. Il `name` del secondo elemento è null. Campi mancanti e null espliciti possono avere lo stesso valore Java.

## Controllare i tipi dedotti

Le stringhe rimangono stringhe, incluse date e ID con zeri iniziali. Gli interi usano `Long` o `BigInteger`, i decimali `BigDecimal`. Array vuoti, campi con soli null e tipi misti possono richiedere `JsonNode`. Verificali nella documentazione API. I nomi di proprietà vuoti non sono supportati.

Un esempio non dimostra quali campi siano obbligatori. Usa il [generatore JSON Schema](../json-schema-generator/) per descrivere separatamente la struttura o [genera tipi TypeScript](../json-to-typescript-zod/) per un client web.

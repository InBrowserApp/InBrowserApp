## Generare modelli Dart per Flutter

Incolla una risposta API o apri un file JSON UTF-8. Imposta il nome del tipo radice e copia il codice nel progetto oppure scarica il file `.dart`. Il generatore funziona localmente e mantiene nel codice le chiavi JSON originali. Controlla le chiavi prima di condividerlo.

Per `{"user_id":42,"active":true}`, la classe contiene i campi final `int userId` e `bool active`. La factory `fromJson` legge `user_id` e `toJson` scrive la stessa chiave. Gli oggetti annidati hanno classi proprie.

## Decodificare e codificare una risposta

Il codice Dart 3 generato usa `dart:convert`. Puoi usarlo senza installare pacchetti né eseguire una compilazione. Con il nome predefinito e una stringa JSON in `text`, richiama queste funzioni nella tua app.

```dart
final data = decodeResponse(text);
final body = encodeResponse(data);
```

Per `[{"id":1,"name":"Ada"},{"id":2}]`, `Response` è un alias di `List<ResponseItem>`. Il secondo elemento non ha un nome, quindi `name` diventa `String?`. Un campo mancante può essere riscritto come `null`.

## Controllare i tipi dedotti

Un esempio non può stabilire tutte le possibili risposte di un’API. Le stringhe restano stringhe, incluse le date. Liste vuote e valori incompatibili possono produrre `Object?`. Controlla gli identificatori grandi e gli importi decimali: la decodifica JSON può perdere precisione, soprattutto sul web. Valuta l’invio degli identificatori come stringhe.

Controlla altri esempi con il [formattatore JSON](../json-formatter/) o descrivi la struttura prevista con il [generatore di schemi JSON](../json-schema-generator/).

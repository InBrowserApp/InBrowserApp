## Apri uno schema GraphQL

Incolla una definizione nel linguaggio SDL (Schema Definition Language) di GraphQL, apri un file con lo schema oppure importa un risultato di introspezione in JSON. Scegli **Esplora lo schema** per consultare i tipi e le direttive personalizzate. Puoi consultare gli schemi salvati anche quando l’API non è raggiungibile dal browser.

## Passa da un campo al suo tipo

Scegli **Usa esempio** e apri la radice delle query. Trova il campo `book`, controlla il suo argomento obbligatorio `id: ID!` e seleziona `Book` per vedere quali campi puoi richiedere. Un `!` finale indica che il tipo non ammette valori nulli. Le parentesi quadre indicano una lista. In `[Book!]!`, i due punti esclamativi indicano che sia la lista sia i suoi elementi devono avere un valore diverso da null.

## Leggi un risultato di introspezione in JSON

Apri il risultato di introspezione che hai salvato dal tuo client GraphQL. L’esploratore accetta un oggetto JSON con `__schema` oppure una risposta con `data.__schema`. Una normale query GraphQL restituisce dati. Per ottenere un file che descrive l’API, usa la funzione di esportazione dello schema del client oppure esegui una query di introspezione.

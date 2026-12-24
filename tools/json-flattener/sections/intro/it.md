## Appiattire JSON in percorsi di chiavi

Incolla una risposta API o apri un file UTF-8. **Appiattisci** trasforma i campi annidati in un unico oggetto JSON. Per esempio, `{"user":{"name":"Maya"},"tags":["web","app"]}` diventa `{"user.name":"Maya","tags[0]":"web","tags[1]":"app"}`. Questo facilita il confronto tra campi di risposte diverse o la modifica delle chiavi di traduzione. Per inserire i record nelle colonne di un foglio di calcolo, usa il [convertitore da JSON a CSV](/it/tools/json-to-csv-converter/).

## Ripristinare oggetti e array

Scegli **Ricostruisci** per ricreare JSON annidato da un oggetto piatto, oppure usa il risultato come input per invertire la conversione. Un punto separa le chiavi degli oggetti. Gli indici degli array partono da zero e sono tra parentesi quadre. Un array radice usa percorsi come `[0].name`. Il percorso `items.0` indica una chiave di oggetto chiamata `0`, mentre `items[0]` indica un elemento di array.

Usa una chiave tra virgolette e parentesi quadre per un punto o una parentesi letterale o un nome vuoto. Per esempio, `["a.b"]` rappresenta una sola chiave. In JSON le virgolette vanno precedute dal carattere di escape, come in `{"[\"a.b\"]":1}`. Lo strumento conserva numeri grandi, valori null, oggetti e array vuoti. Un array radice vuoto rimane `[]`.

## Perché una conversione può fallire?

Ogni valore piatto deve essere uno scalare, un oggetto vuoto o un array vuoto. Chiavi duplicate, indici mancanti e conflitti come `a` insieme a `a.b` vengono rifiutati per evitare perdite di dati. Usa il [formattatore JSON](/it/tools/json-formatter/) per esaminare l’input. L’elaborazione rimane nel browser. Input e output sono limitati ciascuno a 1 MiB, con un massimo di 64 livelli e 50.000 nodi.

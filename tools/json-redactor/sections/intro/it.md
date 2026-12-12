## Come oscurare campi nel JSON

Incolla un oggetto o un array JSON oppure apri un file UTF-8. Scegli **Trova campi** per vedere i nomi dei campi e quante volte compaiono. I nomi comuni come `email`, `password` e `access_token` sono preselezionati. Cerca nell’elenco e seleziona gli altri campi da nascondere. La ricerca filtra solo l’elenco. Le selezioni si applicano comunque all’intero documento.

Controlla il **JSON oscurato** prima di copiarlo o scaricarlo. **Modifica originale** riporta all’input. L’elaborazione avviene localmente nel browser.

## Cosa succede a oggetti e array annidati?

Selezionando `email` si sostituisce ogni valore con quel nome esatto, anche all’interno degli array. Ad esempio, `{"user":{"email":"ada@example.com","id":42}}` diventa `{"user":{"email":"[REDACTED]","id":42}}`. Il nome `Email` è una scelta distinta. Se un nome compare due volte nello stesso oggetto, entrambi i valori vengono sostituiti.

Selezionando `user` nello stesso esempio si ottiene `{"user":"[REDACTED]"}`. L’intero oggetto viene sostituito da un’unica stringa, quindi i campi selezionati al suo interno non aumentano il conteggio delle sostituzioni. La stessa regola vale per gli array. I valori non selezionati conservano la rappresentazione originale, inclusi gli identificativi numerici grandi.

## Cosa controllare prima di condividere JSON?

I suggerimenti si basano sui nomi dei campi. Un dato privato può ancora comparire in una chiave, un URL, un messaggio o una stringa contenente altro JSON. Leggi il risultato e controlla i campi usati dalla tua applicazione. Il segnaposto cambia il tipo di un numero, un oggetto o un array in una stringa. Usa la copia oscurata come esempio e conserva l’originale per le applicazioni che richiedono i tipi originali.

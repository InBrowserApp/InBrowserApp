## Convertire parametri URL in JSON

Incolla una query string, un corpo di modulo codificato come `application/x-www-form-urlencoded` o un URL HTTP o HTTPS completo. Il risultato si aggiorna durante la digitazione. Viene convertita solo la query. L’indirizzo della pagina e l’eventuale frammento dopo `#` sono esclusi. La conversione avviene nel browser senza aprire l’URL né caricare i dati.

Ad esempio, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` diventa `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. È utile per riprodurre una richiesta API o controllare un filtro che accetta più valori.

- Il segno più rappresenta uno spazio. Usa `%2B` per un più letterale, `%26` per una e commerciale dentro un valore e `%23` per un cancelletto. I valori vengono decodificati una volta in UTF-8.
- Una chiave senza valore, come `flag` o `flag=`, produce una stringa vuota. Numeri e booleani restano testo, quindi ID come `007` mantengono gli zeri iniziali.
- Le chiavi ripetute formano array nell’ordine dei valori. Parentesi quadre e punti fanno parte della chiave. Ad esempio, `item[]=a&item[]=b` produce `{"item[]":["a","b"]}`.

## Riconvertire JSON in una query string

Usa «Inverti» per spostare il risultato nel campo di input oppure cambia direzione prima di incollare JSON. Inserisci un oggetto piatto come `{"active":true,"id":[7,8]}`. Il risultato è `active=true&id=7&id=8` senza punto interrogativo iniziale. Usa il [generatore di URL](../url-parser-builder/) per combinarlo con l’indirizzo di una pagina.

Gli array diventano parametri ripetuti. Oggetti annidati, valori nulli e array vuoti non hanno un’unica rappresentazione standard nei moduli. Scegli il formato previsto dalla tua API prima di convertirli. Per una stringa JSON incorporata in un parametro, usa invece il [codificatore di componenti URL](../url-component-encoder-decoder/).

## Cosa cambia in una conversione di andata e ritorno?

Un singolo valore diventa una stringa anche se inizialmente era un numero o un array con un elemento. I valori con la stessa chiave vengono raggruppati e gli spazi sono scritti come `+`. La forma e l’ordine dei parametri possono cambiare. Conserva l’URL originale se un servizio richiede una corrispondenza esatta, ad esempio per un link di download firmato.

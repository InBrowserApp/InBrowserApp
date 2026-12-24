## Trasforma un array JSON in tabella Markdown

Incolla un array di oggetti o apri un file JSON UTF-8. Ogni oggetto diventa una riga. Anche i campi presenti più avanti nell’array ricevono colonne. Controlla l’anteprima, poi copia il Markdown in un README, issue o pull request GitHub. Puoi anche scaricare un file `.md`.

Ad esempio, `[{"name":"Maya","score":0},{"name":"Leo"}]` crea due righe con colonne `name` e `score`. Il punteggio di Maya è `0`. La cella di Leo è vuota perché il campo manca. Un `null` esplicito appare come testo `null`. Gli ID numerici grandi mantengono le cifre.

## Campi annidati e array

Con l’espansione attiva, `{"contact":{"city":"Oslo"}}` crea una colonna chiamata `contact.city`. Un punto in una chiave letterale è contrassegnato da una barra inversa per distinguerlo da un percorso annidato. Disattiva l’espansione per mantenere l’oggetto come JSON compatto. Gli array restano sempre in una sola cella.

Se la risposta racchiude i record in un campo come `data`, copia solo quell’array. Usa prima il [formattatore JSON](/it/tools/json-formatter/) per esaminare la struttura.

## Cosa succede ai caratteri Markdown?

Il convertitore esegue l’escape di barre verticali e caratteri di formattazione affinché un valore come `A|B` resti in una cella. Le interruzioni di riga nelle stringhe diventano `<br>`. L’anteprima mostra i dati. I dettagli di rendering, come i link automatici, dipendono dalla destinazione. Usa l’[editor di tabelle Markdown](/it/tools/markdown-table-editor/) per modificare allineamento o singole celle.

L’elaborazione resta nel browser. L’input è limitato a 64 KiB, 50 colonne e 2.000 celle di dati, incluse quelle vuote.

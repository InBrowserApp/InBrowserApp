## Provare espressioni XPath su XML

Incolla l’XML o apri un file UTF-8, inserisci un’espressione XPath e seleziona **Valuta XPath**. Usa il motore XPath 1.0 del browser per provare un selettore prima di usarlo in un’integrazione, un test o uno script. I dati inseriti e i risultati restano nel browser.

## Leggere e usare il risultato

XPath può selezionare nodi oppure restituire una stringa, un numero o un valore booleano. Gli elementi corrispondenti vengono mostrati in formato XML. Per gli attributi e i nodi di testo viene mostrato il valore. Carica l’esempio e usa `//ns:book/@id` per ottenere gli ID dei libri o `count(//ns:book)` per contarli. Puoi copiare il risultato per usarlo altrove.

## Interrogare XML con namespace

Usa i prefissi dichiarati nell’elemento radice del documento XML o aggiungi i tuoi in **Prefissi dei namespace**. Per esempio, con `b=urn:books` puoi usare la query `//b:book`. Quando la radice dichiara un namespace predefinito, lo strumento gli assegna un prefisso disponibile come `ns` e lo mostra insieme al risultato. Usa quel prefisso per i nomi degli elementi nell’espressione, anche se l’XML originale non lo usa.

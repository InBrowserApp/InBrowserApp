## Come correggere JSON non valido

Incolla il testo o apri un file UTF-8, poi seleziona **Ripara JSON**. Confronta il risultato con l’input. Attiva **Mostra modifiche** per vedere le aggiunte sottolineate e le rimozioni barrate. **Copia JSON** e **Scarica JSON** usano sempre il risultato pulito, anche quando il confronto è visibile. La riparazione avviene localmente nel browser.

## Quali errori JSON si possono riparare?

Ad esempio, `{name: 'Ada', active: True,}` diventa `{"name": "Ada", "active": true}`. Lo strumento racchiude le chiavi tra virgolette, sostituisce gli apici singoli con virgolette doppie, converte il valore booleano e rimuove l’ultima virgola. Può anche rimuovere commenti e delimitatori dei blocchi di codice Markdown, inserire virgole mancanti e chiudere alcuni array o oggetti incompleti.

Se una risposta API termina a metà di un array, una parentesi quadra di chiusura può renderla di nuovo valida. Questo non recupera i record mancanti. Controlla l’ultimo elemento rispetto alla fonte prima di importare il risultato. Se vedi un numero di riga e colonna, controlla quel punto e il valore precedente nell’originale, poi riprova.

## La riparazione modificherà i miei dati?

Il JSON valido rimane invariato. Un numero come `9007199254740993` conserva le sue cifre perché lo strumento restituisce il testo senza ricostruirlo a partire da numeri JavaScript. Altre applicazioni potrebbero arrotondare gli identificativi grandi durante la lettura del file.

Per un input non valido, [jsonrepair](https://github.com/josdejong/jsonrepair) deduce una possibile correzione. Lo strumento verifica che il risultato sia analizzabile come JSON. Anche una stringa è JSON valido e una chiave ripetuta può superare questo controllo. Esamina valori e struttura prima di utilizzarli. Se un sistema richiede campi o tipi specifici, valida il risultato rispetto al suo JSON Schema.

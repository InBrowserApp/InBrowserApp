## Che cosa sono JSONL e NDJSON?

JSON Lines (JSONL) e JSON delimitato da caratteri di a capo (NDJSON) memorizzano un valore JSON completo per riga. Di solito le applicazioni scrivono un oggetto per ogni voce di log, evento o riga esportata. Sono validi anche array, stringhe, numeri, valori booleani e `null`. Ogni riga è autonoma, quindi i programmi possono leggere o aggiungere i record man mano che arrivano. Per questo il formato è diffuso nei log strutturati, nei flussi di eventi, nelle esportazioni da database e nei set di dati per l’apprendimento automatico.

## Come aprire un file JSONL e cercarvi del testo

Apri o trascina un file locale `.jsonl`, `.ndjson`, `.log` o di testo, oppure incolla il contenuto nel campo di origine. Il visualizzatore controlla ogni riga appena i dati sono disponibili. Seleziona un record per vedere il JSON formattato o copia il suo testo originale. La ricerca esamina i nomi e i valori dei campi come sono scritti nell’originale, senza distinguere maiuscole e minuscole. I numeri di riga corrispondono al file originale anche se cerchi del testo o cambi pagina.

I file e il testo incollato vengono elaborati localmente nel browser.

## Come individuare e correggere le righe NDJSON non valide

Seleziona **Solo errori** per visualizzare tutte le righe con errori. Espandi una riga per leggere il messaggio del parser e il testo originale. Il numero di riga indica dove ritrovarla nell’editor. Puoi continuare a consultare i record validi mentre correggi gli errori.

Tra le cause comuni ci sono record incompleti, chiavi senza virgolette, virgole dopo l’ultimo elemento e record suddivisi in più righe. Usa testo UTF-8 con un valore per riga. Sono supportate le terminazioni di riga LF e CRLF di Windows. Le righe vuote vengono segnalate come errori ed è consentito un carattere di a capo alla fine del file. La convalida controlla la sintassi JSON di ogni riga. I record possono avere campi diversi e lo strumento non verifica la conformità a un JSON Schema.

## Quando usare il Formattatore JSON

Usa il [Formattatore JSON](../json-formatter/) per un singolo documento JSON, per esempio una risposta API con rientri o un array contenente più oggetti. Usa questo visualizzatore se ogni riga del file contiene un record a sé, senza virgole tra le righe e senza un array che le racchiuda.

## Come controllare se i font sono incorporati in un PDF

Scegli un PDF per visualizzare le sue risorse dei font. Controlla prima le voci **Non incorporato**. Se la tipografia richiede font incorporati, apri il documento originale, scegli un font che ne consenta l’incorporamento ed esporta di nuovo il PDF con l’opzione attiva. Controlla il nuovo file prima di inviarlo.

Cerca per nome del font per filtrare il rapporto. La copia include tutti i risultati, anche quelli oltre l’elenco visibile. Le pagine sono numerate da 1, copertina inclusa. Risorse dei font distinte possono avere lo stesso nome e uno stato di incorporamento diverso.

## Che cosa significano i dettagli dei font?

- **Incorporato** significa che il PDF contiene un flusso del programma del font o, per un font Type 3, definizioni dei glifi. Non garantisce che ogni glifo funzioni. Anche un font standard come Helvetica può essere sostituito se non è incorporato.
- Un **prefisso di sottoinsieme** come `ABCDEF+` in `ABCDEF+MyFont` suggerisce che l’esportazione abbia incluso solo alcuni glifi. Un sottoinsieme può essere incorporato. Il nome da solo non dimostra quali glifi siano presenti.
- **ToUnicode** indica una mappa esplicita dai codici carattere al testo Unicode. Senza di essa, la copia può comunque funzionare grazie ad altre codifiche. Prova a [estrarre il testo](../pdf-text-extractor/) per verificare il risultato.

## Perché l’elenco può differire dalla pagina stampata?

Lo strumento segue le risorse delle pagine e gli XObject Form nidificati. Una risorsa condivisa può essere elencata in pagine in cui non viene mai disegnata. Non cerca nelle rappresentazioni delle annotazioni né nei pattern. Le pagine digitalizzate e le lettere convertite in tracciati possono non contenere risorse dei font.

Usa il [controllo della smarginatura PDF](../pdf-bleed-checker/) per le dimensioni di taglio o [valida PDF/A](../validate-pdfa/) per i requisiti di archiviazione. Un elenco di font da solo non conferma l’idoneità alla stampa o la conformità.

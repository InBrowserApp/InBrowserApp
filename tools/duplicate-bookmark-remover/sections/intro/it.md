## Come rimuovere i segnalibri duplicati

Esporta i segnalibri in HTML dal gestore di Chrome, dal menu Preferiti di Edge o dalla Libreria di Firefox. Conserva l’esportazione come backup. Aprila qui per confrontare gli URL ripetuti e controllare titoli e cartelle prima di scaricare un nuovo file.

Per impostazione predefinita rimane la prima copia in ogni cartella. Se hai salvato lo stesso URL due volte in **Letture** e una in **Lavoro**, il risultato ne mantiene uno in ciascuna cartella. Il confronto tra tutte le cartelle mantiene una sola copia. Prima e ultima si riferiscono all’ordine del file, indipendentemente dalla data di aggiunta.

## Quali URL sono duplicati?

Lo strumento confronta l’indirizzo completo dopo aver decodificato le entità HTML e rimosso gli spazi circostanti. Titoli diversi possono puntare allo stesso URL. Differenze di maiuscole, protocollo, barre finali, parametri di query o frammenti mantengono distinti i link. Per esempio, `https://example.org/guide#setup` e `https://example.org/guide#faq` restano distinti.

Sono supportati solo segnalibri HTTP e HTTPS senza credenziali incorporate. Il nuovo file conserva cartelle annidate, ordine dei link, titoli e date di aggiunta valide. Bookmarklet, file locali, icone, etichette, descrizioni e separatori sono esclusi. Controlla il numero di link esclusi prima di usare il risultato.

## Importare l’HTML pulito

Usa l’opzione del browser per importare segnalibri da HTML. L’importazione di solito li aggiunge a quelli esistenti. Prova in un profilo separato prima di modificare la raccolta principale. Lo strumento non può modificare o eliminare i segnalibri nel browser.

Per visualizzarli in un foglio di calcolo usa [Segnalibri in CSV](../bookmarks-to-csv-converter/). Per trasformare un elenco di indirizzi web in un file di importazione usa il [generatore HTML di segnalibri](../bookmarks-html-generator/).

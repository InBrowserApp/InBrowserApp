## Come dividere i fogli Excel in file separati

Scegli una cartella di lavoro `.xlsx` locale. Controlla i nomi dei fogli e gli intervalli utilizzati, poi seleziona le schede necessarie. Una scheda selezionata viene scaricata come singolo file XLSX. Più schede vengono scaricate in uno ZIP con una cartella di lavoro separata per ogni foglio. Ad esempio, selezionando January e February ottieni `January.xlsx` e `February.xlsx`.

Ogni file contiene un foglio visibile con il nome della scheda originale. Lo strumento modifica i nomi dei file contenenti caratteri riservati o che altrimenti coinciderebbero. La cartella di lavoro originale rimane sul dispositivo e non viene modificata.

## Cosa succede alle formule?

Ogni nuova cartella di lavoro contiene i valori salvati delle celle. Una formula che fa riferimento a un’altra scheda mantiene l’ultimo risultato salvato, così puoi condividere un riepilogo senza includere il foglio di origine. La formula viene rimossa. Il browser non ricalcola la cartella di lavoro. Se mancano risultati, le relative celle restano vuote. Se i valori devono essere aggiornati, ricalcola e salva in Excel prima di dividere.

## Cosa controllare prima di condividere

All’inizio sono selezionati solo i fogli visibili. Un foglio nascosto o molto nascosto diventa visibile se scegli di esportarlo. **Le righe e le colonne nascoste sono incluse.** Controlla i dati esportati, compresi i risultati salvati da altri fogli, prima di inviarli.

Testo, numeri, date, formati numerici comuni e celle unite vengono conservati. Colori, font, grafici, immagini, commenti, link e impostazioni della cartella di lavoro vengono omessi. Questo strumento accetta cartelle XLSX non crittografate. Per un file meno recente, usa prima [XLS in XLSX](../xls-to-xlsx-converter/).

Per esportare un CSV per foglio, usa l’[esportatore di dati dei fogli di calcolo](../spreadsheet-data-export/). Per dividere una tabella per numero di righe o dimensione, usa il [divisore CSV](../csv-splitter/).

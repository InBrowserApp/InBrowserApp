## Come unire i fogli Excel

Apri una cartella di lavoro XLSX e scegli i fogli da accodare. Controlla il numero di righe e il primo record di ogni foglio selezionato. Attiva i nomi dei fogli di origine se vuoi risalire al foglio di ogni riga, quindi scarica la cartella di lavoro unita.

Le righe seguono l’ordine originale dei fogli. I record duplicati vengono mantenuti. Per unire prima file separati, usa [Unire file Excel](../merge-excel-files/). Per dividere una cartella di lavoro in singoli file, usa [Dividere una cartella Excel](../excel-workbook-splitter/).

## Cosa succede se le colonne sono diverse?

La prima riga non vuota di ogni foglio fornisce le intestazioni. Se gennaio contiene `ID, Item, Units` e febbraio `Item, ID, Region`, il risultato contiene `ID, Item, Units, Region`. Gli ID di febbraio sono allineati con quelli di gennaio e i campi mancanti restano vuoti. La colonna facoltativa `source_sheet` identifica il foglio originale. Un suffisso evita i conflitti di nome.

Usa una tabella per foglio con intestazioni di testo univoche. Gli spazi iniziali e finali sono ignorati, ma `SKU` e `sku` sono colonne diverse. Rimuovi le righe del titolo, separa le celle unite e assegna un nome alle colonne senza intestazione. Le righe vuote vengono ignorate. Deseleziona i fogli di riepilogo per evitare di includere i totali come record.

## Cosa contiene il download?

Il nuovo XLSX contiene valori e formati numerici. Le formule diventano gli ultimi risultati salvati. Se i risultati mancano o non sono aggiornati, ricalcola e salva prima il file in Excel. Grafici, stili, commenti e collegamenti vengono omessi.

I fogli nascosti sono esclusi. **Le righe e le colonne nascoste nei fogli selezionati diventano visibili.** Controlla il risultato prima di condividerlo. La cartella di lavoro viene elaborata localmente nel browser.

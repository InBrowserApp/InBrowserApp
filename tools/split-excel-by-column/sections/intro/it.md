## Dividere un foglio Excel in più file

Apri una cartella di lavoro XLSX, scegli un foglio visibile e seleziona la colonna che identifica i gruppi. Controlla valori, numero di righe e nomi dei file prima di scaricare lo ZIP. Estrai l’archivio per ottenere un file Excel per gruppo. L’elaborazione avviene nel browser.

Per esempio, un elenco di ordini contiene tre righe con le regioni Est, Ovest ed Est. Scegli la colonna della regione per ottenere due file. Il file Est contiene il primo e il terzo ordine nell’ordine originale. Il file Ovest contiene solo il secondo. Ogni file inizia con la stessa intestazione.

## Come vengono raggruppate le righe

La prima riga non vuota è l’intestazione. Le lettere delle colonne aiutano a distinguere intestazioni duplicate o mancanti. Le righe vuote vengono ignorate. Le righe con la cella di raggruppamento vuota finiscono in un file separato. Maiuscole, minuscole e spazi sono rilevanti. Un numero e le stesse cifre salvate come testo sono valori distinti. I file sono numerati per evitare che nomi simili si sovrascrivano.

Scegli una colonna con al massimo 500 gruppi. Se un identificativo univoco dell’ordine crea troppi file, prova con la regione o il reparto. Per le schede dei fogli esistenti usa il [divisore di cartelle di lavoro Excel](../excel-workbook-splitter/). Per parti di dimensione fissa usa il [divisore CSV](../csv-splitter/).

## Contenuto delle nuove cartelle di lavoro

Ogni file contiene le righe selezionate con i valori salvati e i formati numerici. Formule, collegamenti, commenti, stili visivi e grafici vengono omessi. Se le formule non hanno risultati salvati, ricalcola e salva la cartella di lavoro in Excel. Separa le celle unite prima di dividere.

**Le righe nascoste o filtrate e le colonne nascoste vengono incluse e diventano visibili.** Rimuovi le colonne riservate e controlla i file esportati prima di condividerli. I fogli nascosti vengono ignorati.

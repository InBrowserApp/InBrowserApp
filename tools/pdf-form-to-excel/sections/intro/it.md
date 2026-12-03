## Come raccogliere in Excel le risposte dei moduli PDF

Seleziona i moduli PDF compilati che hai ricevuto. Nell’anteprima della cartella di lavoro, controlla i nomi dei file di origine e i valori dei campi, quindi scegli **Scarica il file Excel (.xlsx)**. La cartella di lavoro contiene una riga per ogni PDF leggibile e una colonna per ogni campo. Se un PDF non ha campi supportati, l’elenco dei file ne indica il motivo, così puoi ritrovare e verificare l’originale.

Se 40 fornitori ti restituiscono lo stesso modulo di registrazione, per esempio, puoi consultare i nomi dei referenti, i codici fornitore e le risposte alle caselle di controllo in un solo foglio Excel. Un testo come `00124` conserva gli zeri iniziali. Le caselle di controllo diventano valori booleani di Excel. Se sono state selezionate più opzioni nello stesso elenco, ciascuna appare su una riga distinta nella stessa cella.

## Quali PDF puoi usare?

Usa moduli PDF interattivi, detti anche AcroForms, con campi che puoi selezionare o compilare. Lo strumento legge campi di testo, caselle di controllo, pulsanti di opzione, menu a discesa e caselle di riepilogo. La cella corrispondente resta vuota se il campo manca o non è stato compilato. L’elenco dei file indica i PDF ignorati perché non erano leggibili o perché usano moduli XFA.

Se un modulo compilato è stato stampato o appiattito, i valori dei campi fanno parte della pagina. Procurati una copia interattiva salvata per includerla nel gruppo. Se ti servono le righe e le colonne di una tabella visibile su una pagina PDF, usa [Estrai tabelle da PDF](/it/tools/extract-pdf-tables/). I moduli vengono elaborati nel browser.

## Come vengono abbinati i campi tra i file?

La cartella di lavoro usa i nomi interni esatti dei campi del PDF, che possono differire dalle etichette visualizzate. Se due copie usano lo stesso nome di campo, le risposte finiscono nella stessa colonna. Nomi diversi producono colonne separate. Per facilitare il confronto, usa copie dello stesso modello e controlla l’anteprima se ricevi una versione diversa.

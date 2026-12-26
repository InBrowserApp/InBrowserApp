## Come apro un estratto CAMT.053 in Excel?

Scegli l’estratto **CAMT.053 XML** della banca o prova l’esempio. Controlla conto, date e importi nell’anteprima, poi scarica il CSV. In Excel importalo come UTF-8 con la virgola come delimitatore. Imposta le colonne di conto e riferimento come **Testo** per conservare gli zeri iniziali. Se il foglio usa la virgola decimale, scegli impostazioni locali che leggano il punto decimale durante l’importazione degli importi.

## Quali transazioni compaiono nel CSV?

Ogni registrazione bancaria (`Ntry`) diventa una riga. Un accredito di EUR 1250.00 appare come **1250.00** e un addebito di EUR 48.75 come **-48.75**. La valuta ha una colonna dedicata. Filtra per conto, valuta e stato della registrazione prima di sommare gli importi. I saldi iniziale e finale sono esclusi.

Un pagamento raggruppato può contenere più dettagli di transazioni in una registrazione. Il convertitore conserva una sola volta il totale della banca e combina nomi e dettagli di pagamento disponibili nella stessa riga. La data contabile indica quando la banca ha registrato l’operazione. La data valuta viene usata per il calcolo degli interessi.

## Quali file posso usare?

Usa un estratto conto bancario ISO 20022 non compresso in UTF-8 con un messaggio `BkToCstmrStmt`. I rapporti CAMT.052, le notifiche CAMT.054 e le istruzioni di pagamento sono messaggi diversi. Il CSV è un riepilogo. Conserva l’XML per la riconciliazione e i dettagli specifici della banca.

Per altre esportazioni bancarie prova [OFX in Excel](../ofx-to-excel/) o [QIF in CSV](../qif-to-csv-converter/).

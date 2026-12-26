## Convertire una tabella larga in formato lungo

I report delle vendite mensili spesso hanno una colonna per ogni mese. Molti grafici, database e strumenti di analisi richiedono una sola colonna per la data e una per il valore. **Annullare il pivot** ripete gli identificativi per ogni misurazione. I singoli record vengono conservati senza sommarli.

Incolla un intervallo da Excel o Google Sheets oppure apri un file CSV o TSV UTF-8. Usa una riga di intestazione con un nome distinto per ogni colonna. Seleziona le colonne da mantenere, come prodotto e negozio. Se necessario, rinomina le due nuove colonne. L’anteprima segue prima l’ordine originale delle righe e poi quello delle colonne.

## Esempio con due mesi

Con le intestazioni `Prodotto,Gen,Feb` e una riga `Tè,12,9`, mantieni Prodotto e chiama le nuove colonne Mese e Vendite. Le righe risultanti sono `Tè,Gen,12` e `Tè,Feb,9`. Dieci prodotti e dodici colonne mensili producono **120 righe** se si includono i valori vuoti.

Lascia disattivata l’opzione **Ignora valori vuoti** per conservare le misurazioni mancanti. Attivandola vengono eliminate le celle vuote, ma lo zero viene mantenuto. Per gli identificativi con zeri iniziali, importa il CSV scaricato come testo nel foglio di calcolo. In esportazione lo strumento antepone un apostrofo alle possibili formule.

## Quando conviene invece trasporre o creare un pivot?

Usa il [traspositore CSV](../csv-transposer/) per scambiare tutti gli assi di righe e colonne. Usa il [generatore di tabelle pivot](../pivot-table-generator/) per riepilogare i record lunghi per gruppo. Per una cartella di lavoro Excel, copia prima l’intervallo o [esporta il foglio in CSV](../spreadsheet-data-export/).

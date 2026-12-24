## Come unire file Excel in una cartella di lavoro

Scegli o trascina almeno due file XLSX. Usa le frecce per ordinare le cartelle, controlla l’elenco delle nuove schede e scarica `merged.xlsx`. Ogni cartella contribuisce con i fogli visibili nel loro ordine originale. I file restano nel browser.

Ad esempio, se gennaio e febbraio hanno entrambi un foglio chiamato `Sales`, la nuova cartella contiene `Sales` e `Sales (2)`. I nomi duplicati sono confrontati senza distinguere maiuscole e minuscole. I nomi lunghi vengono abbreviati se necessario per rispettare il limite Excel di 31 caratteri.

## Cosa succede a formule e dati nascosti?

La cartella mantiene i valori delle celle e i formati numerici. Le formule diventano gli ultimi risultati salvati. Un risultato può essere obsoleto o vuoto se non è mai stato salvato. Ricalcola e salva ogni sorgente in Excel prima dell’unione. Grafici, commenti, collegamenti ipertestuali e stili visivi vengono rimossi.

I fogli nascosti vengono ignorati. **Righe e colonne nascoste nei fogli visibili sono incluse.** I risultati salvati delle formule possono anche rivelare dati di un foglio nascosto. Controlla il download prima di condividerlo.

## Quali cartelle posso unire?

Usa file XLSX ordinari e non cifrati. Per i file più vecchi, usa il [convertitore da XLS a XLSX](/it/tools/xls-to-xlsx-converter/). Tutte le cartelle devono usare lo stesso sistema di date. Mescolare i sistemi 1900 e 1904 può spostare le date di 1.462 giorni.

Questo strumento mantiene i fogli separati. Per impilare le righe sotto una sola intestazione, esporta i fogli come CSV e usa [unisci file CSV](/it/tools/merge-csv-files/). Per salvare le schede come cartelle separate, usa il [divisore di cartelle Excel](/it/tools/excel-workbook-splitter/).

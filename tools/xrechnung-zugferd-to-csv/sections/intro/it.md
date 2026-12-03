## Convertire fatture XRechnung e ZUGFeRD in un unico CSV

Seleziona o trascina insieme i file delle fatture. L’anteprima mostra una riga per ogni fattura leggibile. Scegli **Scarica CSV** per salvare l’intero lotto, anche se l’anteprima mostra solo le prime righe. Apri il CSV UTF-8 in Excel, LibreOffice Calc o Google Sheets. Se Excel inserisce tutto in una sola colonna, importa il file come UTF-8 usando la virgola come separatore. Importa la colonna del numero di fattura come testo per conservare gli zeri iniziali.

## Quali file puoi usare?

XRechnung usa XML UBL o CII. Per ZUGFeRD 2.x e Factur-X, scegli il PDF con l’XML della fattura incorporato oppure l’XML estratto. Per un PDF ordinario o una scansione, chiedi al mittente la fattura strutturata. I file ignorati durante la conversione sono elencati con nome e motivo. Puoi comunque scaricare le fatture lette correttamente.

## Leggere importi e note di credito nel file esportato

Il CSV include nome del file di origine, numero e data della fattura, fornitore, tipo di documento, valuta, totale netto, IVA, totale lordo e importo da pagare. Ogni importo proviene dal rispettivo campo della fattura. Gli importi mancanti restano vuoti e l’importo da pagare può differire dal totale lordo per acconti o arrotondamenti. L’esportazione conserva la valuta e i segni dichiarati, anche per le note di credito. Filtra per valuta prima di sommare gli importi e usa il tipo di documento per riconciliare le note di credito.

I file vengono elaborati nel browser. Conserva le fatture originali per i tuoi archivi. Usa il [visualizzatore di fatture elettroniche](/tools/e-invoice-viewer/) per esaminare le righe e i dettagli di pagamento di una singola fattura.

## Come unire due file CSV per colonna

Apri entrambi i file CSV e scegli in ciascuno la colonna di corrispondenza. Le intestazioni possono essere diverse, ad esempio `SKU` in un listino prezzi e `Product code` in un’esportazione dell’inventario. Inserisci le intestazioni di colonna nella prima riga compilata di entrambi i file. Scegli **Unisci file** per combinare i record.

La corrispondenza usa i valori esatti delle colonne selezionate. Ad esempio, `0012` e `12` sono chiavi diverse. Le chiavi vuote restano senza corrispondenza. Prova l’esempio di prezzi e giacenze per vedere un prodotto con una voce di inventario corrispondente, un prodotto senza giacenza e la giacenza di un prodotto assente dal listino.

## Conservare le corrispondenze e trovare le righe mancanti

La vista **Con corrispondenza** mostra le righe combinate quando viene trovata una corrispondenza. **Solo primo file** e **Solo secondo file** mostrano i record senza corrispondenza nell’altro file. **Tutte le righe** include sia le corrispondenze sia i record senza corrispondenza. Il download usa la vista corrente e include tutte le sue righe, anche quando l’anteprima ne mostra solo le prime.

Il report riunisce le colonne di corrispondenza in un’unica colonna chiave e aggiunge lo stato della corrispondenza. Conserva le altre colonne di entrambi i file e assegna nomi distinti alle intestazioni ripetute. Se una chiave si ripete, ogni coppia corrispondente occupa una riga. Ad esempio, una riga di prezzo e due righe di giacenza per lo stesso SKU producono due righe unite.

## Usare il CSV in un foglio di calcolo

Il file scaricato è un CSV UTF-8 importabile in Excel, Google Sheets o LibreOffice. Importa le colonne degli identificativi come testo se devi conservare gli zeri iniziali. Entrambi i file di input vengono elaborati nel browser.

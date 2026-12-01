## Come dividere un file in parti

Scegli un file in **Dividi file** e imposta la dimensione massima delle parti. Un file di 250 MiB diviso a 100 MiB produce due parti da 100 MiB e una da 50 MiB. Scarica le parti singolarmente oppure usa **Scarica parti in ZIP** per salvarle insieme. Estrai il ZIP per ottenere le parti separate da trasferire.

## Come unire parti numerate

Apri **Unisci parti** e seleziona tutte le parti di un file. Lo strumento legge i numeri dai nomi e ordina le parti numericamente. Supporta nomi come `backup.bin.part001-of-003` e suffissi numerici semplici come `backup.bin.001`. Quando il gruppo è pronto, seleziona **Scarica file unito** per riottenere `backup.bin`.

## Verifica che tutte le parti siano presenti

Conserva ogni nome generato con numero e totale. In un gruppo di tre, `backup.bin.part001-of-003` e `backup.bin.part002-of-003` indicano allo strumento che manca la parte 3. I nomi con suffissi semplici come `.001` indicano l’ordine. Per unire questo formato, seleziona tutte le parti, compresa l’ultima. Divisione e unione elaborano i byte grezzi sul dispositivo.

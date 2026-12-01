## Come confrontare due file binari

Seleziona i due file e fai clic su **Confronta file**. Funziona con archivi, immagini firmware, dati esportati e altri file. Lo strumento legge a blocchi le posizioni corrispondenti e conta tutte le differenze. Entrambi i file vengono letti nel browser e restano sul dispositivo.

## Leggere offset e byte esadecimali

L’offset parte da zero all’inizio di ogni file. Ad esempio, `0x00000010` è l’offset 16, il diciassettesimo byte. Se alla stessa posizione il primo file contiene `7F` e il secondo `80`, si conta una posizione di byte differente. La tabella mostra in ordine fino alle prime 64 differenze; il totale include tutte le posizioni differenti.

## Confrontare file di lunghezza diversa

Quando un file è più corto, la tabella mostra **Fine del file** nelle posizioni che non raggiunge. Se un file di 100 byte è identico ai primi 100 byte di un file di 104 byte, la prima differenza è all’offset 100 e il totale è di quattro differenze. Il confronto usa gli stessi offset, quindi un byte inserito può spostare il resto di un file e creare molte differenze successive.

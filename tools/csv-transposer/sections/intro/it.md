## Come trasporre un file CSV o un foglio di calcolo

Apri un file CSV o TSV oppure incolla le celle copiate da Excel o Fogli Google. Seleziona **Trasponi tabella**. La prima riga diventa la prima colonna. Un elenco su una sola colonna diventa una singola riga. L’ordine dei valori resta invariato e il file originale rimane sul tuo dispositivo.

Questo prospetto delle vendite ha tre righe e quattro colonne.

```csv
Prodotto,Gen,Feb,Mar
Tè,18,21,16
Caffè,24,19,25
```

Dopo la trasposizione, ogni mese occupa una riga. La tabella risultante ha quattro righe e tre colonne.

```csv
Prodotto,Tè,Caffè
Gen,18,24
Feb,21,19
Mar,16,25
```

## Cosa succede alle intestazioni, alle virgolette e alle celle mancanti?

Ogni riga diventa una colonna con tutte le sue celle, comprese le intestazioni e i valori ripetuti. Nei campi racchiusi tra virgolette, lo strumento conserva i separatori, le virgolette doppie scritte due volte di seguito e le interruzioni di riga. Le righe più corte vengono completate a destra con celle vuote fino a raggiungere la lunghezza della riga più lunga. La tabella trasposta può contenere al massimo un milione di celle, incluse quelle vuote aggiunte.

Se il numero di colonne nell’anteprima è errato, scegli il separatore manualmente. Puoi usare una virgola, una tabulazione, un punto e virgola o una barra verticale. Per un intervallo di celle copiato da un foglio di calcolo, scegli **Tabulazione**. I file possono essere in UTF-8 oppure in UTF-16 con indicatore dell’ordine dei byte (BOM). Se prima vuoi filtrare le righe o spostare alcune colonne, apri l’[Editor CSV](/it/tools/csv-editor/).

## Copiare la tabella o scaricare un file

**Copia tabella** separa le celle con tabulazioni per incollarle in un foglio di calcolo. Durante la copia, lo strumento aggiunge un apostrofo prima degli identificatori come `00123` e dei valori che iniziano con `=`, `+`, `-` o `@` affinché il foglio di calcolo li tratti come testo.

Scarica il file delimitato per mantenere i valori originali dei campi, compresi gli zeri iniziali, senza aggiungere questi apostrofi. All’apertura del file, il foglio di calcolo può interpretare alcuni valori come date, numeri o formule. Se i dati provengono da una fonte non attendibile, importali come testo. Per creare una cartella di lavoro di Excel, apri il file scaricato nel [Convertitore da CSV / TSV a XLSX](/it/tools/csv-to-xlsx-converter/).

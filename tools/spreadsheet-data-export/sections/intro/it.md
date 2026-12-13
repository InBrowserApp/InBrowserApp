## Esporta un foglio di lavoro in un formato portabile

Apri un file .xlsx, .xlsm, .xltx o .xltm o .numbers locale o trascinalo nell’esportatore. Scegli un foglio di lavoro in base al nome originale, inclusi i fogli nascosti, e seleziona CSV, TSV, JSON o Markdown. Visualizza il risultato in anteprima, copialo o scarica un file UTF-8 con un nome basato sulla cartella e sul foglio di lavoro. Sostituire o chiudere il file annulla le operazioni non ancora completate e rimuove i download precedenti. Anche il Visualizzatore XLSX offre l’azione «Esporta foglio di lavoro» per il foglio corrente.

L’intervallo di celle predefinito è il rettangolo più piccolo che contiene valori salvati o formule. Le celle e le righe vuote all’interno del rettangolo restano nel risultato. Puoi inserire un altro intervallo, ad esempio A1:D20, e scegliere «Applica intervallo». Un foglio vuoto produce un file di testo vuoto o un array JSON vuoto, a meno che tu non scelga esplicitamente un intervallo.

## Convertire Apple Numbers in CSV

Apri un archivio `.numbers` non crittografato di Numbers 3 o successivo. Ogni tabella appare separatamente con il nome del foglio e della tabella. Ad esempio, un foglio di budget con tabelle di entrate e uscite produce due file CSV quando scarichi tutte le tabelle in uno ZIP. Per copiare una tabella, selezionala nell’elenco mantenendo CSV selezionato. Puoi anche inserire un intervallo più piccolo, come `A1:D20`.

Le date formattate includono l’ora. Le durate sono espresse in giorni, quindi 12 ore equivalgono a 0,5 giorni. Le formule usano i risultati salvati. Il CSV omette il layout originale, i grafici e gli stili. Per mantenere più tabelle insieme in una cartella di lavoro, usa il [convertitore da Numbers a Excel](../numbers-to-xlsx-converter/).

## Esportare tutti i fogli Excel in CSV in un unico ZIP

Apri una cartella di lavoro con più fogli e scegli **Scarica tutti i fogli come CSV (ZIP)**. Lo ZIP contiene un CSV per ogni foglio, con il nome della scheda del foglio come nome del file. Ad esempio, una cartella con le schede January e February produce `January.csv` e `February.csv` in un unico download. I caratteri non utilizzabili nei nomi dei file vengono sostituiti e ai nomi coincidenti viene aggiunto un numero.

L’archivio include anche i fogli nascosti e vuoti. Ogni CSV usa l’intervallo di dati predefinito del proprio foglio, i valori formattati delle celle e testo UTF-8. Per esportare solo una parte di un foglio o scegliere un formato o una modalità dei valori diversi, usa i controlli del singolo foglio.

## Scegli come rappresentare valori e intestazioni

Il testo formattato segue i formati numerici supportati, mantenendo le date visualizzate e i formati numerici con zeri iniziali quando disponibili. I formati che dipendono dalle impostazioni locali possono differire da Excel. I valori memorizzati conservano numeri e valori booleani; le date restano numeri seriali della cartella di lavoro senza acquisire un fuso orario. Le celle di testo mantengono il testo in entrambe le modalità. Le formule usano i risultati salvati senza ricalcolo. Un risultato salvato mancante diventa una cella vuota, con un avviso nell’interfaccia. Gli errori del foglio di calcolo restano stringhe leggibili, come #DIV/0!.

CSV e TSV racchiudono tra virgolette i campi che contengono separatori, virgolette o interruzioni di riga. JSON è un array di array di righe: la prima riga resta nei dati, le intestazioni duplicate o vuote non diventano chiavi di oggetti e le celle vuote usano null. Markdown può usare la prima riga come intestazione o aggiungere un’intestazione vuota sopra tutte le righe di dati. I segni di punteggiatura Markdown, l’HTML, le barre verticali e le interruzioni di riga nelle celle vengono sottoposti a escape o rappresentati in modo sicuro. Importa le colonne come testo quando devi conservare ID come `00123` o stringhe che iniziano con `=`. I download usano UTF-8 senza indicatore dell’ordine dei byte; scegli UTF-8 quando importi in un’altra applicazione.

## Elaborazione locale e compatibilità

La cartella di lavoro resta in questo browser e non viene caricata su server né salvata dallo strumento. Macro, script e connessioni a dati esterni non vengono eseguiti o aggiornati. Le righe e le colonne nascoste sono incluse nell’intervallo selezionato. Le celle unite non vengono espanse in valori ripetuti. Grafici, immagini, commenti e stili della cartella di lavoro non fanno parte di questi formati di testo.

Le cartelle di lavoro crittografate, danneggiate o non supportate mostrano un errore chiaro. Un’esportazione di grandi dimensioni può superare la memoria del browser. Lo strumento esporta i dati salvati; non modifica la cartella di lavoro e non garantisce che un’altra applicazione per fogli di calcolo interpreti i campi di testo semplice allo stesso modo.

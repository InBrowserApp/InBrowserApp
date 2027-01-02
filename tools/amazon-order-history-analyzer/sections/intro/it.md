## Quanto ho speso su Amazon?

Consulta la cronologia degli ordini del negozio Amazon per vedere l’importo lordo per anno. Seleziona un anno per confrontare i mesi in cui hai effettuato ordini. Seleziona una valuta alla volta per vedere i risultati separatamente. Il riepilogo mostra il numero di ordini distinti e l’ordine di maggior valore del periodo. Puoi copiarlo senza includere gli identificativi degli ordini, i nomi dei prodotti o gli indirizzi.

Nella sezione privacy del tuo account Amazon richiedi una copia dei tuoi dati e includi la cronologia degli ordini. Quando l’archivio è pronto, decomprimilo e scegli `Retail.OrderHistory.1.csv` oppure `Order History.csv`. Apri un solo file degli ordini del negozio alla volta. Il browser lo legge sul dispositivo senza chiederti la password di Amazon.

## Perché il numero di ordini può differire dal numero di righe?

Un ordine può contenere più prodotti. Ad esempio, due righe con lo stesso `Order ID` e importi di 12,50 e 7,50 USD contano come un unico ordine da 20,00 USD. Un altro ordine da 5,00 USD porta il totale a **25,00 USD per due ordini**. L’ordine di maggior valore è di 20,00 USD.

Lo strumento somma una sola volta l’importo di ogni riga indicato in `Total Owed` o `Total Amount`, senza moltiplicarlo per `Quantity`. Anche le righe duplicate contribuiscono al totale, quindi usa il file originale senza aggiungere copie con dati sovrapposti. Per la data si considera il giorno riportato in `Order Date`, senza conversione del fuso orario.

## Quali righe vengono incluse?

Usa un file UTF-8 con valori separati da virgole e intestazioni in inglese. Ogni riga deve avere un identificativo dell’ordine, una data che inizi con `YYYY-MM-DD`, un codice di tre lettere in `Currency` e un totale non negativo. Per gli importi nel CSV usa il punto decimale, al massimo quattro decimali e nessun separatore delle migliaia. Il rapporto conta le righe ignorate nell’intero file.

Le righe con `Canceled` o `Cancelled` in `Order Status` o `Shipment Status` vengono escluse. Gli altri stati, compresi gli ordini aperti, rientrano nel calcolo se la riga è valida. Se le colonne di stato mancano o sono tradotte, alcuni ordini annullati possono restare nel totale. I dati non vengono riconciliati con rimborsi separati, file di acquisti digitali o movimenti bancari. Il risultato può differire dall’importo netto addebitato sulla carta.

Esamina le singole righe nell’[editor CSV](../csv-editor/) o raggruppale in base ad altre colonne con il [generatore di tabelle pivot](../pivot-table-generator/).

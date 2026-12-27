## Come convertire CSV in JSON Lines

Incolla un intervallo di un foglio di calcolo o apri un file CSV o TSV UTF-8. Controlla il separatore rilevato nell’anteprima. Per impostazione predefinita la prima riga fornisce le chiavi JSON. Ogni intestazione deve essere univoca e non vuota. Se il file inizia con dati, disattiva l’opzione per la prima riga per generare chiavi come `column1` e `column2`.

Ogni record diventa un oggetto JSON distinto. Le righe vuote vengono ignorate, mentre le celle vuote restano stringhe vuote. Racchiudi tra virgolette i campi che contengono un separatore o un’interruzione di riga. Un’interruzione in un campo tra virgolette viene codificata, ad esempio come `\n`, mantenendo l’oggetto su una riga. La conversione avviene localmente nel browser.

## Esempio con codice prodotto

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Con il rilevamento dei valori attivo, le quantità diventano numeri. Lo zero iniziale mantiene ogni codice prodotto come testo.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Lascia disattivato il rilevamento per numeri di conto e altri identificativi. Per impostazione predefinita ogni valore è una stringa. Il rilevamento riconosce i numeri JSON e i valori letterali minuscoli `true`, `false` e `null`, anche nei campi CSV tra virgolette. Il convertitore scrive direttamente i valori numerici, ma alcuni lettori arrotondano gli interi grandi. Date, virgole decimali e valori circondati da spazi restano testo.

## Quando usare JSONL o NDJSON

[JSON Lines](https://jsonlines.org/) e NDJSON separano i record con un’interruzione di riga. Le importazioni batch come BigQuery possono leggere un oggetto alla volta. Il file UTF-8 scaricato non ha un indicatore dell’ordine dei byte e termina con un’interruzione di riga. Copia e download includono tutti i record anche se l’anteprima è ridotta.

Usa il [visualizzatore JSONL](../jsonl-viewer/) per esaminare i singoli record. Per un’API che richiede un unico array, scegli [CSV in JSON](../csv-to-json-converter/). Per riportare i record in un foglio di calcolo, usa [JSONL in CSV](../jsonl-to-csv-converter/).

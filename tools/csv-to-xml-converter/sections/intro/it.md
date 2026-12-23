## Come convertire CSV in XML

Incolla un intervallo di un foglio di calcolo o apri un file CSV o TSV UTF-8. Controlla il separatore rilevato nell’anteprima. Mantieni attiva l’opzione intestazione se la prima riga contiene i nomi delle colonne. Altrimenti la prima riga diventa dati e le colonne si chiamano `column1`, `column2` e così via.

L’elemento radice racchiude il documento. Ogni riga di dati diventa un elemento figlio. Per un catalogo prodotti, cambia `rows` in `catalog` e `row` in `product`. Con l’intestazione `sku,title`, il record `001,"Tea & coffee, 2 kg"` produce questo XML.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Cosa succede ai nomi di colonna insoliti?

Le intestazioni univoche come `sku` diventano nomi di elementi. Se un’intestazione è vuota, ripetuta o non rispetta le regole di denominazione supportate, ogni valore usa un elemento field, ad esempio `<field name="Unit price">12.50</field>`. Questo conserva la grafia e l’ordine delle colonne. Rinomina le intestazioni nell’[editor CSV](/it/tools/csv-editor/) se il programma di importazione richiede tag specifici.

## Preparare un’importazione

I valori restano testo. Le celle vuote producono elementi vuoti. Racchiudi tra virgolette i campi che contengono il separatore o interruzioni di riga e raddoppia le virgolette interne. Le righe vuote vengono ignorate. Ogni record deve avere lo stesso numero di campi.

La conversione avviene localmente. L’input è limitato a 256 KiB, 100 colonne e 50.000 celle. L’output XML è limitato a 2 MiB. Per uno schema richiesto, controlla il risultato con il [validatore di schemi XML](/it/tools/xml-schema-validator/). Per estrarre righe da un documento esistente, usa [XML in CSV](/it/tools/xml-to-csv-converter/).

## Come convertire una colonna in un elenco separato da virgole

Incolla una colonna di codici prodotto da Excel o Fogli Google. Se scegli **Un elemento per riga** in ingresso e **Virgola (,)** in uscita, le tre righe `0012`, `0085` e `0012` diventano `0012,0085,0012`. L’ordine, gli zeri iniziali e i duplicati restano invariati.

Usa **Scambia separatori** per invertire la conversione senza sostituire il testo originale. Per incollare i valori in più celle di una stessa riga del foglio di calcolo, scegli **Tabulazione** come separatore di uscita. Per scambiare le righe e le colonne di un’intera tabella, usa [Trasponi righe e colonne di un CSV](/it/tools/csv-transposer/).

## Come dividere un elenco se i nomi contengono virgole?

Scegli **Virgola (,)** in ingresso e **Un elemento per riga** in uscita. Dall’elenco `"Lee, Sam",Robin` ottieni due righe. La prima contiene `Lee, Sam` e la seconda `Robin`. Metti le virgolette di apertura all’inizio del campo. Se il valore contiene virgolette doppie, raddoppia quelle interne, come in `"Size ""M"""`.

Con **Un elemento per riga** in ingresso, il convertitore legge ogni riga come testo semplice. Con gli altri separatori riconosce i campi tra virgolette e unisce le righe nell’ordine originale. Se un elemento tra virgolette occupa più righe, scegli un separatore di uscita diverso da **Un elemento per riga** per mantenerlo in un unico campo.

## Come mantenere o eliminare gli elementi vuoti

Per impostazione predefinita, il convertitore rimuove gli spazi iniziali e finali di ogni elemento e ignora gli elementi vuoti. Per conservare il campo vuoto in `A,,C`, disattiva **Ignora gli elementi vuoti**. Per mantenere i rientri, disattiva anche **Rimuovi gli spazi iniziali e finali di ogni elemento**. Usa l’[ordinatore di righe di testo](/it/tools/text-line-sorter/) per ordinare le righe o eliminare i duplicati.

Prima di incollare testo di provenienza incerta in un foglio di calcolo, imposta il formato delle celle su testo semplice. Alcuni programmi interpretano come formule i valori che iniziano con `=`.

## Come estrarre link da HTML

Incolla il codice di un articolo, menu di navigazione o modello email, oppure apri un file HTML UTF-8 fino a 2 MiB. Lo strumento elenca i link nell’ordine del documento, inclusi i duplicati. Legge il markup localmente senza caricare immagini, eseguire script o aprire link.

Usa **Copia URL** per ottenere una destinazione per riga. Scegli **Scarica CSV** per esaminare destinazioni, testi dei link e valori `rel` in un foglio di calcolo. I link ripetuti permettono di confrontare le etichette della stessa destinazione.

## Convertire link relativi in URL completi

Per esempio, incolla questo link e inserisci `https://example.org/docs/start` come URL della pagina originale.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

La destinazione è `https://example.org/prices`, il testo del link è `Pricing` e la relazione è `nofollow`. Se il primo `<base href>` nell’HTML è valido, ha la precedenza. Senza un indirizzo base i link relativi rimangono relativi.

## Quali link sono inclusi?

Lo strumento legge i valori `href` non vuoti di `<a>` e `<area>`. Include link web, frammenti, email e telefono. Ignora altri schemi come `javascript:` e `data:`. I link delle immagini possono usare il testo alternativo. Le etichette provengono dal codice e possono differire dalla pagina visualizzata.

I link creati solo dagli script non compaiono nell’HTML statico. Per testo semplice o Markdown usa [Estrai URL da un testo](/it/tools/url-extractor/). Per leggere i paragrafi circostanti usa [Convertitore da HTML a testo](/it/tools/html-to-text-converter/).

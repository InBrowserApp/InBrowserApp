## Come esportare gli articoli di WordPress in Markdown

Nella bacheca di WordPress apri **Strumenti → Esporta**. Seleziona tutti i contenuti, gli articoli o le pagine e scarica il file di esportazione. WordPress chiama questo formato XML **WXR** (WordPress eXtended RSS). Se ricevi uno ZIP, estrai prima il contenuto e apri un file XML alla volta. Per i siti di grandi dimensioni, esporta gli articoli per intervallo di date.

Cerca un titolo per vedere il codice sorgente Markdown di un articolo o di una pagina. Puoi copiarlo, scaricare un singolo file `.md` o salvare tutti i file convertiti in uno ZIP. La ricerca modifica solo l’elenco dell’anteprima.

## Cosa contiene ogni file?

L’intestazione YAML conserva il titolo, il tipo di contenuto, lo slug originale, la data di pubblicazione, le categorie e i tag quando disponibili. Ad esempio, da un articolo con lo slug `river-walk` puoi ottenere il file `1-river-walk.md`. Il prefisso numerico distingue i file con lo stesso slug.

Il convertitore trasforma i titoli, gli elenchi, il testo in evidenza, i link e il codice presenti nel contenuto salvato. Un titolo come `<h2>Percorso</h2>` diventa `## Percorso`. Controlla a mano gli shortcode, i blocchi personalizzati, le tabelle e i contenuti incorporati. Il convertitore non può eseguire i plugin di WordPress né riprodurre un tema.

## Cosa resta fuori dallo ZIP?

Sono inclusi solo gli articoli e le pagine pubblicati senza password. Le bozze, gli articoli privati, gli allegati e i tipi di contenuto personalizzati rientrano nel conteggio degli elementi ignorati. Commenti, password e campi personalizzati sono esclusi.

I link alle immagini puntano ancora alle posizioni originali. Esegui un backup separato dei file multimediali prima di chiudere il sito. Controlla il Markdown e i link prima di pubblicare il file o di aprirlo in un visualizzatore che carica immagini remote. Dopo aver spostato i file, esegui la [verifica dei link locali in Markdown](/it/tools/markdown-local-link-checker/). Per un singolo frammento HTML, usa il [convertitore da HTML a Markdown](/it/tools/html-to-markdown-converter/).

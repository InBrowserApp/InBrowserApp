## Verificare un font con il testo che userai

Trova caratteri cinesi, kana giapponesi, accenti e simboli mancanti prima di approvare una prova di stampa o pubblicare un font web. Apri un file TTF, OTF, WOFF o WOFF2 e incolla il testo definitivo. Il file del font e il testo vengono letti nel browser.

## Trovare e copiare i caratteri mancanti

Con **Scegli il file del font**, apri il file che verrà effettivamente distribuito, ad esempio il file WOFF2 con il sottoinsieme di caratteri usato dal tuo sito. Incolla il contenuto in **Testo da verificare** oppure usa **Inserisci testo di esempio** per provare diversi sistemi di scrittura e simboli.

Il risultato elenca ogni carattere mancante una sola volta, con il suo punto di codice Unicode e il numero di occorrenze. Seleziona **Copia i caratteri mancanti** per verificarli con un altro font o condividere l’elenco con chi cura il progetto grafico. Ad esempio, se `漢` compare due volte e il font non ha una corrispondenza per quel carattere, il risultato mostra `U+6F22` e due occorrenze.

## Interpretare la copertura e i font di riserva

Lo strumento cerca i punti di codice Unicode nella mappa dei caratteri del font selezionato. Gli spazi, i caratteri di controllo e quelli ignorabili per impostazione predefinita, come i selettori di variazione, vengono saltati. Un accento combinante viene verificato come punto di codice a sé quando compare separatamente nel testo.

Un browser o un editor può mostrare un carattere mancante con un font di riserva. Usa il resoconto per individuare queste lacune, poi controlla una prova nell’impaginazione effettiva per verificare legature, sequenze di emoji, varianti e altri effetti di composizione dei glifi.

## Come rimuovere i tag HTML

Incolla il codice sorgente HTML da un CMS, un modello email o una pagina web, oppure apri un file locale UTF-8 `.html` o `.htm`. Il testo semplice si aggiorna mentre modifichi. Copialo in una nota o in un modulo, oppure scarica un file TXT UTF-8. Se hai copiato una selezione formattata da una pagina web, usa invece il [pulitore di testo formattato](/it/tools/rich-text-cleaner/).

Il convertitore rimuove i tag e decodifica i riferimenti ai caratteri. Per esempio, `<p>A &amp; <strong>B</strong></p>` diventa **A & B**. I paragrafi restano separati, `<br>` inizia una nuova riga e gli elenchi mantengono punti o numeri. Le tabulazioni separano le celle nelle tabelle semplici. Un blocco `<pre>` conserva spazi e interruzioni di riga.

## Come mantenere gli indirizzi dei link

Per impostazione predefinita, `<a href="/map">Map</a>` diventa **Map**. Attiva **Includi gli URL dei link** per ottenere `Map (/map)`. Gli indirizzi relativi restano relativi. Le immagini forniscono il testo alternativo quando disponibile. Per mantenere titoli ed enfasi come formattazione, usa il [convertitore da HTML a Markdown](/it/tools/html-to-markdown-converter/).

## Perché il testo può differire dalla pagina web?

Il browser analizza il codice localmente senza visualizzare la pagina, eseguire script o richiedere risorse collegate. Ignora script, stili, metadati del documento ed elementi con l’attributo `hidden`. Le regole CSS non vengono valutate, quindi può apparire testo nascosto da un foglio di stile. Il contenuto caricato successivamente da JavaScript potrebbe mancare. Tratta il risultato come testo semplice perché un esempio codificato come `&lt;b&gt;` diventa un `<b>` letterale.

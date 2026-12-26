## Googlebot può eseguire la scansione di questo URL?

Incolla le regole del file `/robots.txt` del sito, inserisci un URL completo o un percorso come `/shop/item`, quindi scegli il nome di un crawler. Il risultato si aggiorna mentre modifichi i dati. Usa il numero di riga per individuare la regola che determina il risultato. Per creare un file, apri il [generatore robots.txt](../robots-txt-generator/).

Il tester applica le regole fornite al percorso e alla stringa di query. Ignora i frammenti come `#reviews`. Non contatta il sito, non controlla le risposte HTTP e non verifica che il file appartenga a questo host. In produzione, schema, host e porta devono corrispondere.

## Quale regola prevale?

Il tester combina i gruppi con lo stesso token di user agent senza distinguere maiuscole e minuscole. Usa il gruppo `*` solo se non esiste un gruppo corrispondente esatto. Verifica un token di prodotto come `Googlebot` o `Bingbot`, non la stringa completa dello user agent di un browser. Alcuni crawler possono usare alias o altri gruppi alternativi.

I percorsi distinguono maiuscole e minuscole. Prevale il pattern corrispondente più lungo; in caso di parità prevale `Allow`. Ad esempio, `Disallow: /shop/` blocca `/shop/item`, ma `Allow: /shop/public/` consente a un crawler di visitare `/shop/public/catalog`. Un `Disallow:` vuoto non impone restrizioni.

Un asterisco corrisponde a zero o più caratteri. Un simbolo del dollaro finale indica la fine. Quindi `Disallow: /*.pdf$` blocca `/guide.pdf`, ma non corrisponde a `/guide.pdf?v=2`. Il tester accetta fino a 500 KiB e valuta `User-agent`, `Allow` e `Disallow`. Altri campi come `Sitemap` non determinano l’accesso per la scansione.

## Una pagina bloccata può comunque apparire nella ricerca?

Sì. I motori di ricerca possono trovare il suo URL tramite link. Un crawler bloccato da robots.txt generalmente non può leggere l’istruzione `noindex` di una pagina. Usa l’autenticazione per i contenuti privati. Per le regole di corrispondenza, consulta [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) e gli [esempi di Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).

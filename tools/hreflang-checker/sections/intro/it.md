## Controlla il codice HTML o una sitemap XML

Incolla l’elemento head dell’HTML della pagina o apri un file HTML locale per esaminarne i link alternativi. Se nell’HTML manca un URL canonico assoluto, inserisci l’URL della pagina pubblicata. Scegli **Sitemap XML** per controllare le annotazioni `xhtml:link` nella sitemap. Lo strumento esamina nel browser il codice che fornisci.

## Leggi i codici lingua e gli URL alternativi

Usa un codice lingua supportato, come `en`, con un codice facoltativo per il sistema di scrittura o l’area geografica, come in `zh-Hans` o `en-GB`. Usa `x-default` se vuoi specificare una pagina predefinita. Ogni link alternativo richiede un URL assoluto. Se nella stessa pagina si ripete un codice lingua, può risultare ambiguo quale versione usare.

## Verifica i riferimenti alla stessa pagina e i link di ritorno

Una pagina con hreflang dovrebbe includere un link a sé stessa. Se la sitemap contiene anche la pagina alternativa, lo strumento può verificare se questa rimanda alla pagina di origine. **Link di ritorno non verificato** indica che il codice fornito non è sufficiente per controllare quel link. Fornisci una sitemap con entrambe le pagine per confrontarle in un’unica verifica.

## Controlla i risultati prima di pubblicare

Inizia dalle pagine che presentano problemi. Correggi il codice HTML o la sitemap, quindi verifica di nuovo il markup aggiornato. Controlla che ogni link alternativo punti alla versione pubblicata nella lingua prevista. [Guida di Google Search Central alle versioni localizzate](https://developers.google.com/search/docs/specialty/international/localized-versions)

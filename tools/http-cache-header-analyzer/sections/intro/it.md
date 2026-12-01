## Analizza le intestazioni della cache HTTP

Nella scheda Rete degli strumenti di sviluppo del browser, copia le intestazioni di risposta di una richiesta. Puoi anche usare l’output di `curl -I` per un endpoint che gestisce HEAD e GET in modo coerente. Incolla un’intestazione per riga. La riga di stato HTTP è facoltativa. Se il testo contiene più risposte HTTP in sequenza, lo strumento analizza l’ultima. Il testo viene elaborato nel browser.

## Confronta la validità nella cache del browser e della CDN

Con `Cache-Control: public, max-age=300, s-maxage=3600`, la risposta resta valida per cinque minuti nella cache del browser. In una cache condivisa, come quella di una CDN o di un proxy, dura un’ora perché `s-maxage` ha la precedenza. Se nessuna delle due direttive si applica, l’analizzatore calcola la differenza tra `Expires` e `Date`, se disponibili.

La durata si calcola a partire dall’origine della risposta, quindi una parte potrebbe essere già trascorsa quando la ricevi. Consulta `Age` per vedere l’età dichiarata da una cache a monte. Le intestazioni descrivono le regole della cache. Per verificare se la CDN ha servito una risposta dalla cache, controlla le sue intestazioni di risposta o i suoi log. Anche il metodo della richiesta, lo stato della risposta, l’autorizzazione e le impostazioni della CDN possono influire sul salvataggio in cache.

## Come funzionano il salvataggio e la riconvalida

`no-store` indica alle cache di non salvare la risposta. `private` limita il salvataggio alla cache dell’utente. `no-cache` richiede una verifica prima del riutilizzo. Una cache può usare `ETag` o `Last-Modified` per effettuare la verifica tramite una richiesta condizionale. Se il contenuto è rimasto uguale, il server può restituire `304 Not Modified`. Quando `private` o `no-cache` specifica campi tra virgolette, le cache che supportano questa sintassi possono ometterli. L’analizzatore descrive la risposta completa di tutti i campi.

`Vary` indica quali intestazioni di richiesta distinguono le varianti di una risposta. Ad esempio, `Vary: Accept-Encoding` separa le risposte in base alle codifiche accettate dal client. Con `Vary: *`, i valori delle intestazioni di una richiesta successiva non permettono di selezionare una risposta salvata. Consulta la [guida MDN alla cache HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) e l’[RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).

## Copia le intestazioni originali dell’email

Apri il sorgente del messaggio e copia tutte le intestazioni, oppure apri un file EML salvato. In Gmail, scegli **Mostra originale** dal menu Altro del messaggio. In Outlook, trovi le intestazioni Internet nei dettagli del messaggio. Lo strumento analizza la sezione delle intestazioni localmente nel browser. Consulta le istruzioni di [Gmail](https://support.google.com/mail/answer/29436?hl=en) e [Outlook](https://support.microsoft.com/en-us/outlook/view-internet-message-headers-in-outlook).

## Leggi il percorso di recapito SMTP

Quando accettano un messaggio, i server di posta aggiungono in cima un’intestazione `Received`. La cronologia inverte l’ordine di questi campi e mostra per primo il passaggio più vecchio. Per ogni passaggio mostra il server di invio, quello ricevente, il protocollo se indicato e l’ora registrata in UTC. Apri **Intestazione Received** per confrontare i dati estratti con il campo originale. Consulta la [RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html#section-4.4) e la [RFC 5322](https://www.rfc-editor.org/rfc/rfc5322.html).

## Interpreta i ritardi tra i passaggi

Il ritardo è la differenza tra due orari registrati consecutivi. Nell’esempio, il relay di invio e quello di ricezione registrano il messaggio a 42 secondi di distanza. Se manca un orario, l’intervallo resta indeterminato. Se l’orario è anteriore a quello del passaggio precedente, verifica se gli orologi dei server sono disallineati. Le intestazioni descrivono il percorso registrato in questa copia del messaggio. Usa i log del provider di posta per confermare dove si è verificato un ritardo o se il messaggio è arrivato nella posta in arrivo.

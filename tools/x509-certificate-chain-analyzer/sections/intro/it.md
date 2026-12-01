## Verifica una catena di certificati PEM

Apri un file con certificati PEM, come `fullchain.pem`, oppure incolla i blocchi dei certificati. Metti per primo il certificato finale, seguito dai certificati delle CA intermedie nello stesso ordine della catena di emissione. Se hai il certificato radice, puoi aggiungerlo come ultimo blocco. Seleziona **Verifica catena** per vedere l’emittente, le date di validità in UTC e l’esito della verifica della firma di ogni certificato.

## Individua un emittente mancante o diverso

Ogni certificato viene verificato con quello successivo nell’insieme. Se il nome dell’emittente è diverso, controlla l’ordine e verifica se manca un certificato intermedio. Se i nomi coincidono e la verifica della firma fallisce, potresti avere un emittente con lo stesso nome e una chiave diversa. Lo strumento verifica anche i vincoli di base CA dell’emittente, l’uso della chiave per firmare certificati quando indicato e il limite di lunghezza del percorso di certificazione.

In genere i server TLS inviano il certificato finale e quelli intermedi. Se l’emittente dell’ultimo certificato non è nell’insieme, verifica se si tratta di un intermedio che il server deve inviare o di una radice già considerata attendibile dai client. La firma di un certificato autofirmato si verifica con la chiave pubblica del certificato stesso. L’attendibilità del certificato dipende dalle ancore di fiducia configurate nel client.

## Interpreta la validità e l’attendibilità

Il periodo di validità viene confrontato con l’ora attuale del dispositivo. Questi controlli aiutano a individuare problemi nell’insieme PEM. L’archivio dei certificati attendibili del client, il nome host, lo scopo del certificato, le informazioni sulla revoca e altri criteri del percorso di certificazione influiscono sull’accettazione della catena da parte di un’applicazione. I certificati restano nel browser. Consulta la [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) per i profili dei certificati e [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) per verificare una catena con un archivio di fiducia esplicito.

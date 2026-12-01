## Come rimuovere i parametri di tracciamento da un link

Incolla un indirizzo HTTP o HTTPS in **Link da pulire**. Per pulire più URL, inseriscine uno per riga. Il risultato si aggiorna durante la digitazione e mostra numero e nomi dei parametri rimossi. Seleziona **Copia risultato** per copiare l’elenco. Lo strumento modifica il testo nel browser senza aprire i link.

## Quali parametri di tracciamento vengono rimossi?

Lo strumento rimuove tag di campagna comuni come `utm_source` e `utm_campaign`, ID di clic pubblicitari come `fbclid` e `gclid` e alcuni identificativi di condivisione su siti come YouTube, Instagram, Spotify e Bilibili. Ad esempio, `https://example.com/search?q=coffee&utm_source=newsletter#results` diventa `https://example.com/search?q=coffee#results`. Il termine di ricerca e il frammento puntano ancora agli stessi risultati.

## Cosa rimane in un URL pulito?

Lo strumento conserva percorso, frammento e scrittura, codifica e ordine dei parametri di query mantenuti. Sono inclusi, ad esempio, i riferimenti temporali di YouTube e i parametri di siti sconosciuti. Gli URL con campi di firma comuni come `X-Amz-Signature` o `sig` restano intatti, perché modificare la query può impedire l’accesso. Gli indirizzi non supportati e le altre righe non vuote restano come inseriti.

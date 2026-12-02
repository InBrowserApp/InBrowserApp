## Come verificare le firme digitali di un PDF

Scegli un PDF che hai ricevuto, ad esempio un contratto, una fattura o un rapporto. La verifica parte automaticamente e mostra un risultato per ogni firma digitale o marca temporale del documento. Il PDF resta nel browser. Usa **Prova un PDF firmato** per vedere come appare nei risultati una firma basata su certificato.

## Come interpretare il risultato di integrità

**Integrità del contenuto firmato confermata** indica che la firma crittografica corrisponde al PDF attuale. Il risultato **Modifiche dopo la firma** indica che la firma corrisponde a una versione firmata precedente e che il file contiene dati aggiunti in seguito. Una seconda firma, l’aggiornamento di un modulo o l’aggiunta di dati di convalida possono creare una nuova versione. Se il documento è stato firmato più volte, controlla il risultato di ogni firma.

**La firma non corrisponde** indica che i byte firmati o i dati della firma non hanno superato il controllo di integrità. Risultati distinti indicano una firma non supportata o la mancanza dei dati necessari alla verifica. Se compare **Nessuna firma digitale trovata**, il PDF può comunque contenere l’immagine visibile di una firma o un campo firma vuoto.

## Come leggere il certificato e la sua impronta

Apri **Dettagli della firma** per consultare il titolare del certificato, l’emittente, le date di validità e l’impronta SHA-256, quando disponibili. I dati provengono dal certificato incluso nel file firmato. Puoi confrontare l’impronta con quella di un certificato ottenuto da una fonte attendibile. Per confermare l’identità del titolare e lo stato di revoca, segui la procedura di verifica dei certificati della tua organizzazione. L’ora di firma registrata nel PDF può provenire dall’orologio del firmatario.

## Quali formati di firma PDF si possono verificare?

Lo strumento verifica le firme distaccate CMS o PKCS#7, le firme PAdES con `ETSI.CAdES.detached` e le marche temporali del documento secondo RFC 3161. Una marca temporale associa una versione del PDF a un’ora registrata da un servizio di marcatura temporale. L’attendibilità e lo stato di revoca del certificato richiedono una verifica separata.

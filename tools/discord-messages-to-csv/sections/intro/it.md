## Esportare i messaggi Discord in un foglio di calcolo

Richiedi i dati nelle impostazioni **Dati e privacy** di Discord includendo i messaggi. Scarica lo ZIP dall’email di Discord. La [guida Discord](https://support.discord.com/hc/it/articles/360004957991) spiega richiesta e cartelle. Scegli lo ZIP o apri il `messages.json` di un canale. Controlla l’anteprima e scarica il CSV UTF-8. I file sono letti nel browser; il convertitore non accede a Discord né apre i link degli allegati.

## Contenuto di ogni riga CSV

Il pacchetto contiene i tuoi messaggi inviati in server, gruppi e messaggi diretti, ma non quelli eliminati o le risposte altrui. Date, testo e interruzioni di riga sono conservati; i link degli allegati possono scadere. `Messages/c123456789012345678/messages.json` fornisce l’ID canale `123456789012345678`; un JSON singolo lascia il campo vuoto. Importa entrambe le colonne ID come **testo** in Excel o Google Sheets per evitare arrotondamenti. Un apostrofo protegge le celle che iniziano con caratteri di formula.

## Limiti e privacy

Usa il formato JSON attuale; i vecchi pacchetti con sole trascrizioni CSV non sono supportati. Limiti: 512 MiB per ZIP o totali, 32 MiB per file di messaggi e 500.000 messaggi. Il CSV può contenere conversazioni private e link. Controllalo con l’[editor CSV](../csv-editor/) o [oscura le colonne](../csv-column-redactor/) prima di condividerlo.

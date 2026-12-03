## Convertire una cartella PST di Outlook in MBOX

Scegli o trascina un file di dati di Outlook (`.pst`), seleziona una cartella di posta, ad esempio Posta in arrivo o Posta inviata, e fai clic su **Esporta in MBOX**. Scarica il file `.mbox` quando è pronto. Ogni file MBOX contiene i messaggi della cartella selezionata. Per trasferire una sottocartella, selezionala e ripeti l’esportazione. Puoi iniziare con una cartella piccola e controllare il risultato nella nuova app di posta prima di trasferire il resto.

Se ti serve ancora un PST, apri Outlook classico per Windows e scegli **File → Apri ed esporta → Importa/Esporta → Esporta in un file → File di dati di Outlook (.pst)**. Scegli la cartella di cui fare il backup. Includi le sottocartelle se vuoi esportarle singolarmente in seguito. Se hai già un backup in formato PST, aprilo direttamente qui.

## Importare il file MBOX in Apple Mail o Thunderbird

- **Apple Mail su Mac**. In Mail, scegli **File → Importa caselle**, seleziona **File in formato mbox** e apri il file scaricato. Trovi i messaggi importati nella casella **Importa** nella barra laterale. Da lì puoi spostarli nella casella che preferisci.
- **Thunderbird**. Installa il [componente aggiuntivo ImportExportTools NG](https://addons.thunderbird.net/en-US/thunderbird/addon/importexporttools-ng/). In **Cartelle locali**, fai clic con il tasto destro sulla cartella di destinazione e scegli l’opzione per importare un file MBOX nel menu del componente aggiuntivo.

Puoi anche aprire il risultato nel [Visualizzatore MBOX](../mbox-viewer/) per controllare i messaggi prima di importarli. Per ottenere un file per ogni email, usa il [Convertitore da MBOX a EML](../mbox-to-eml-converter/).

## Che cosa conserva l’esportazione della posta

Il formato MBOX raccoglie più messaggi in un solo file. Il convertitore ricostruisce ogni email dal PST e include le date salvate, se disponibili, il testo semplice e l’HTML leggibili e i file allegati salvati con il messaggio. I contatti, gli eventi del calendario e le attività rimangono nel PST. Le categorie e le regole rimangono in Outlook. Le date e gli orari salvati vengono esportati in UTC. Gli elementi di Outlook incorporati e le email il cui corpo è disponibile solo in RTF potrebbero risultare incompleti. Se il convertitore segnala che manca del contenuto, confronta la cartella esportata con l’originale prima di usarla come backup.

Il browser legge il PST e crea il file MBOX sul tuo dispositivo. Puoi convertire un archivio esistente senza accedere a un account o installare Outlook. Per un archivio di grandi dimensioni, inizia con una cartella di posta piccola. Se hai un file di cache OST, esporta prima un PST da Outlook.

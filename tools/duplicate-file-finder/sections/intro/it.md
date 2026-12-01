## Come trovare i file duplicati in una cartella

Seleziona **Scegli cartella** per analizzare una cartella e le sue sottocartelle. Prova con i download, foto esportate o un vecchio backup. Il rapporto raggruppa i file con contenuto identico e mostra il percorso di ogni copia. Usa **Copia percorsi** per salvare l’elenco di ogni gruppo mentre esamini i file nel gestore file. L’analisi avviene nel browser e i file restano sul dispositivo.

## Come vengono rilevati i duplicati?

I file della stessa dimensione sono candidati. Lo strumento legge ciascuno a blocchi e confronta il checksum SHA-256 con quello degli altri candidati della stessa dimensione. Ad esempio, `Downloads/photos/beach.jpg` e `Downloads/backup/beach-copy.jpg` compaiono nello stesso gruppo se contengono gli stessi byte. Una foto ridimensionata, un documento modificato o un file con lo stesso solo nome possono avere contenuti diversi.

## Cosa indica la dimensione delle copie aggiuntive?

Lo strumento conta i file che potresti eliminare conservando una copia per gruppo. Un gruppo con tre copie di un file da 4 MiB ha due copie aggiuntive per un totale di 8 MiB. I gruppi con più spazio occupato dalle copie aggiuntive appaiono per primi. Scegli il percorso da conservare in base a dove usi il file. Spostamenti ed eliminazioni si effettuano nel gestore file.

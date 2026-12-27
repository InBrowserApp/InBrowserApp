## Trasformare un elenco Excel in contatti telefonici

Apri una cartella di lavoro XLSX o XLS e scegli un foglio. Usa una riga per persona. Il convertitore legge le righe non vuote del foglio visibile selezionato, comprese quelle filtrate o nascoste. Rimuovi le righe da escludere prima di aprire il file. L’elaborazione avviene nel browser.

Se la prima riga contiene etichette, lascia attiva l’opzione per l’intestazione. Controlla le colonne suggerite e associa le intestazioni personalizzate. Le lettere delle colonne distinguono le etichette ripetute. Per un elenco senza intestazioni, disattiva l’opzione per includere il primo contatto.

## Controllare nomi e numeri di telefono

Per esempio, associa la colonna `Client` al nome completo e `Mobile` al numero di telefono. Una riga con `Alex Rivera` e `+1 202 555 0142` diventa un contatto. Se il nome completo è vuoto, il convertitore usa nome e cognome insieme, oppure azienda, telefono o email, in quest’ordine. Le righe senza identificativo sono conteggiate come ignorate.

Salva i numeri come testo per conservare i prefissi internazionali e gli zeri iniziali. Il convertitore può conservare gli zeri di un formato di visualizzazione salvato, ma non può recuperare cifre già rimosse o arrotondate da Excel. Ricalcola le formule e salva la cartella di lavoro prima della conversione.

## Importare il file VCF

Scarica un file vCard 3.0 in UTF-8 per il foglio selezionato. Apri il VCF nell’app dei contatti oppure selezionalo sotto «Importa» in Contatti Google. Il convertitore esporta un numero di telefono e un indirizzo email per contatto. Importare due volte lo stesso elenco può creare duplicati.

Per un elenco CSV, usa il [convertitore vCard e CSV](../vcard-csv-converter/). Per separare le schede in file singoli, usa il [divisore VCF](../vcf-splitter/).

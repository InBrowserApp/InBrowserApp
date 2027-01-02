## Come trovare i contatti duplicati in un file VCF

Esporta la rubrica in formato vCard dall’app dei contatti. Seleziona qui sopra il file `.vcf` in UTF-8 per controllarlo sul dispositivo. Per confrontare due esportazioni, uniscile prima con lo [strumento per unire file VCF](../vcf-merger/). Se vuoi esaminare ogni copia, disattiva in quello strumento la rimozione delle schede identiche.

Ogni gruppo mostra un numero di telefono o un indirizzo email presente in almeno due schede distinte. Confronta nomi, organizzazioni e recapiti. Ad esempio, due versioni di un contatto possono avere la stessa email, ma solo una riporta il numero di cellulare. Prima di escludere la scheda meno recente, controlla che non contenga informazioni ancora utili.

## Quali dati determinano una corrispondenza?

- Gli indirizzi email vengono confrontati senza distinguere maiuscole e minuscole. I punti e i suffissi introdotti dal segno più vengono mantenuti.
- I numeri di telefono devono avere almeno sette cifre. Spazi, parentesi, punti e trattini vengono ignorati. Ad esempio, `+1 (202) 555-0142` corrisponde a `+12025550142`. Il segno più iniziale conta. Il prefisso internazionale non viene mai dedotto. I numeri con interni o istruzioni di composizione aggiuntive vengono ignorati.
- Il controllo comprende anche gli indirizzi email e i numeri di telefono secondari. Il nome da solo non basta a creare una corrispondenza.

Una famiglia può condividere un numero fisso e più colleghi possono usare la stessa casella di posta. In questi casi mantieni entrambe le schede. Una scheda può comparire in più gruppi. Il suo numero indica la posizione nel file originale e l’esclusione vale per tutti i gruppi.

## Cosa succede ai contatti originali?

All’inizio tutti i contatti sono inclusi. Il file scaricato contiene le schede che mantieni nell’ordine originale, comprese quelle senza corrispondenze. Le foto e i campi personalizzati restano associati alle rispettive schede. I dati delle schede escluse non vengono uniti a quelli delle altre. Conserva una copia di sicurezza e verifica il nuovo file prima di importarlo. Se la rubrica contiene ancora gli originali, l’importazione può creare nuovi duplicati.

Per visualizzare i campi principali in un foglio di calcolo, usa il [convertitore vCard e CSV](../vcard-csv-converter/).

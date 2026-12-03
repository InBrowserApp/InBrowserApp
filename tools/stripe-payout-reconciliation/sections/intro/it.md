## Confronta i bonifici Stripe con gli accrediti bancari

In Stripe, apri **Payout reconciliation** e scarica il CSV **Itemized** per i bonifici automatici. Includi l’ID e la data del bonifico, l’ID della transazione di saldo, la categoria di rendicontazione, la valuta, l’importo lordo, le commissioni e l’importo netto. Includi il codice di riferimento del bonifico o l’ID di tracciamento, se disponibile. Esporta l’estratto conto dello stesso conto bancario per un periodo che comprenda i bonifici.

Apri i due CSV e, se necessario, associa le colonne dell’estratto conto alla data, all’importo e alla valuta. Se il file non ha una colonna per la valuta, seleziona quella del conto bancario. Indica gli importi in unità di valuta, ad esempio `1234.56` USD. Per gli accrediti, l’importo nell’estratto conto deve essere positivo. Puoi associare anche una colonna con il riferimento o la descrizione bancaria per individuare i bonifici. Entrambi i file rimangono nel browser.

Aggiungi i nomi delle colonne nella prima riga del CSV bancario. Usa il punto come separatore decimale per gli importi esportati da Stripe.

## Controlla corrispondenze, commissioni e rimborsi per bonifico

Lo strumento raggruppa le righe Stripe per ID del bonifico, somma gli importi netti e mostra le commissioni e i rimborsi nella stessa valuta. Cerca prima un ID del bonifico, un codice di riferimento o un ID di tracciamento univoco. Se il riferimento corrisponde ma l’importo o la valuta differiscono, la riga resta nel report per la verifica. In mancanza di un riferimento, lo strumento suggerisce un accredito univoco con lo stesso importo e la stessa valuta entro tre giorni dalla data del bonifico Stripe.

Se più accrediti o bonifici potrebbero corrispondere, consulta l’estratto conto prima di scegliere. La data del bonifico Stripe è una data di rendicontazione. La banca può registrare l’accredito in un giorno diverso. Se includi altri versamenti nel file bancario, potrebbero comparire tra gli accrediti senza corrispondenza.

## Esporta le differenze da verificare

Seleziona **Esporta le differenze** per salvare in un CSV le corrispondenze suggerite, le differenze di importo o valuta e le righe senza corrispondenza. Usa l’ID del bonifico e il numero di riga dell’estratto conto per ritrovare ogni voce nei file originali. Per i campi di esportazione e le tempistiche dei bonifici automatici, consulta il [report di riconciliazione dei bonifici Stripe](https://docs.stripe.com/reports/payout-reconciliation).

La differenza è l'accredito bancario meno il netto Stripe e si calcola solo quando la valuta è la stessa.

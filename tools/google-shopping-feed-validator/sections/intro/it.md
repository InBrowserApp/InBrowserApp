## Controlla il feed di Google Shopping prima di caricarlo

Apri un file prodotto di Google Merchant Center o incolla il suo contenuto. Lo strumento legge testo con campi separati da tabulazioni e feed Google in XML RSS o Atom. Puoi anche controllare i dati in formato CSV prima di salvarli in un file con campi separati da tabulazioni per Merchant Center. Seleziona **Prova l’esempio** per vedere come vengono segnalati gli attributi mancanti e i link non validi. Il file viene elaborato nel browser.

## Correggi attributi, prezzi, disponibilità e link

Ogni prodotto richiede un `id` univoco e gli attributi di base, tra cui titolo, descrizione, link al prodotto, link all’immagine, prezzo e disponibilità. Mantieni i nomi degli attributi in inglese e usa i trattini bassi nei nomi come `image_link`. Il report indica la riga del foglio di lavoro o l’articolo XML e mostra l’ID prodotto quando è presente.

Scrivi i prezzi come `19.99 USD`, con un punto decimale e un codice valuta di tre lettere. Per la disponibilità usa `in_stock`, `out_of_stock`, `preorder` o `backorder`. Aggiungi `availability_date` per i prodotti in preordine o in arretrato. Usa link HTTP o HTTPS completi e codifica gli spazi negli URL come `%20`.

## Controlla di nuovo il feed corretto

Modifica il file originale, riaprilo o incolla i dati aggiornati e seleziona **Controlla il feed**. Nei file di testo la riga 1 contiene l’intestazione. Nei file XML gli articoli sono numerati nell’ordine in cui compaiono nel file.

Il controllo riguarda il contenuto del feed e il formato dei link. Merchant Center confronta anche il feed con le pagine dei prodotti e applica regole specifiche per mercato, categoria e account. Consulta la [specifica dei dati di prodotto di Google](https://support.google.com/merchants/answer/7052112?hl=en) per i requisiti e gli attributi aggiuntivi.

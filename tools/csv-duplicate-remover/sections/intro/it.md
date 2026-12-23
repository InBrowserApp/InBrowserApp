## Come rimuovere righe duplicate da un CSV

Incolla un intervallo di un foglio di calcolo o apri un file UTF-8. Controlla il separatore nell’anteprima, soprattutto se i dati contengono virgole decimali. Modifica il rilevamento automatico se le colonne non sono corrette. Disattiva **La prima riga è un’intestazione** se il primo record contiene dati. Le righe vuote vengono ignorate, ma le interruzioni di riga tra virgolette appartengono al loro campo.

**Intera riga** confronta ogni campo. Per trovare ordini o contatti ripetuti, scegli **Colonne selezionate** e seleziona un ID ordine o un indirizzo email. Seleziona più colonne per creare una chiave combinata, ad esempio ID ordine e codice articolo. Se un campo selezionato è vuoto, la riga viene conservata separatamente per evitare di unire record non correlati.

## Quale record conservare?

Supponiamo che le righe siano `A7,Tè,2`, `B8,Caffè,1` e `A7,Tè,5`. Come righe intere sono tutte distinte. Confrontando la prima colonna e conservando l’ultima occorrenza restano `B8,Caffè,1` e poi `A7,Tè,5`. La vista delle righe rimosse contiene `A7,Tè,2`. Ultima significa ultima nell’input, quindi controlla l’ordine prima di usarlo per aggiornamenti.

Il confronto è esatto. Maiuscole, spazi e zeri iniziali contano. Valori come `007` e `7` restano distinti. Usa l’[editor CSV](/it/tools/csv-editor/) per correggere le voci incoerenti prima del confronto.

## Controlla ed esporta

Passa tra righe conservate e rimosse per vedere le prime dieci di ciascun gruppo. La copia o il download esporta tutte le righe del gruppo attivo nell’ordine originale, con lo stesso separatore e l’intestazione facoltativa. Le virgolette possono cambiare. Il testo simile a una formula viene conservato, quindi importa i file sconosciuti come testo nel foglio di calcolo.

L’elaborazione resta in questo browser. Il limite è di 256 KiB di testo UTF-8, 100 colonne e 50.000 celle, intestazione inclusa. Per pulire più esportazioni insieme, [unisci prima i file CSV](/it/tools/merge-csv-files/).

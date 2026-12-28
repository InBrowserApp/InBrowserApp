## Come esportare una chat Telegram in CSV?

In Telegram Desktop apri la conversazione, usa il menu a tre punti e scegli **Esporta cronologia chat**. Seleziona JSON come formato. Puoi deselezionare i media se ti serve solo il testo. Al termine dell’esportazione, apri qui `result.json`.

Se l’esportazione dell’account contiene più conversazioni in `chats.list`, scegli una chat. Anteprima e download includono solo quella conversazione. Apri il file UTF-8 nell’[editor CSV](/it/tools/csv-editor/) o [converti il CSV in Excel](/it/tools/csv-to-xlsx-converter/).

## Cosa contiene ogni riga?

Un messaggio può contenere testo semplice e frammenti formattati. Per esempio, `["Meet at ", {"type":"bold","text":"10"}]` diventa `Meet at 10` in una cella. Il CSV conserva interruzioni di riga e testo visibile dei link. Omette la formattazione e non scarica i file collegati.

Ogni riga include ID della chat e del messaggio, data originale, mittente, testo ed eventuale ID della risposta o percorso dei media. Gli eventi di servizio registrano autore e azione. Una foto senza didascalia può avere un percorso ma nessun testo. Le date restano come esportate, senza conversione del fuso orario.

## Perché alcuni record vengono saltati?

Le voci senza ID del messaggio o data, o con tipo non riconosciuto, vengono saltate. Il foglio esclude la rubrica dell’account, ma nomi, ID e percorsi possono ancora identificare persone. [Oscura le colonne sensibili](/it/tools/csv-column-redactor/) prima di condividere. I valori che potrebbero essere eseguiti come formule ricevono un apostrofo iniziale.

## Esportare una chat WhatsApp in Excel o Google Sheets

Su Android, apri la chat individuale o di gruppo, tocca il menu con i tre puntini e scegli **Altro → Esporta chat**. Su iPhone, tocca il nome del contatto o del gruppo in alto nella chat, poi scegli **Esporta chat**. Se ti servono solo i messaggi, scegli **Senza media** e salva il file dove puoi ritrovarlo facilmente. Per la procedura completa, consulta il [Centro assistenza di WhatsApp](https://faq.whatsapp.com/1180414079177245/).

Controlla l’anteprima e scarica il CSV. In Excel usa **Dati → Da testo/CSV**, scegli UTF-8 e la virgola come delimitatore. In Google Sheets importa il CSV come file. Importa le colonne del mittente e del messaggio come testo per conservare numeri di telefono e zeri iniziali.

## Cosa contiene ogni riga

Il CSV usa quattro intestazioni fisse. Un messaggio di Alex alle 09:30 del 14 maggio 2026 produce questi valori.

```text
Date,Time,Sender,Message
2026-05-14,09:30,Alex,Hi!
```

Il CSV conserva l’ora locale del file esportato. Puoi scegliere l’ordine di giorno e mese solo quando le date del file non permettono di determinarlo con certezza. Ad esempio, `04/05/2026` può indicare il 4 maggio o il 5 aprile. Se compare il selettore, scegli il formato del telefono prima di scaricare il CSV. Confronta le prime righe con la chat originale.

Le interruzioni di riga di un messaggio rimangono in una sola cella. Gli avvisi di sistema senza mittente lasciano vuota quella cella. Al testo che potrebbe avviare una formula viene aggiunto un apostrofo iniziale. Usa l’[editor CSV](../csv-editor/) per controllare le righe o [oscurare colonne](../csv-column-redactor/) prima di condividere.

## Quali file posso convertire?

Elabora una conversazione esportata alla volta. Uno ZIP può contenere media, ma il convertitore legge solo il testo della chat. I riferimenti agli allegati restano testo. Non può aprire backup crittografati né recuperare messaggi eliminati. Formati di data e ora insoliti e intestazioni di messaggi incollate possono influire sul raggruppamento delle righe.

La conversione avviene nel browser. Il file scaricato può contenere messaggi privati e numeri di telefono. Per cercare nella conversazione o stampare un estratto, apri il [visualizzatore di chat WhatsApp](../whatsapp-chat-viewer/).

## Come unire file di testo in ordine

Scegli due o più file o trascinali insieme. Aggiungine altri se necessario, poi sposta ogni file su o giù. Ordina per nome per mettere `part2.txt` prima di `part10.txt`. Controlla l’anteprima e scarica un unico file UTF-8. Gli originali restano invariati.

## Quale separatore usare?

- **A capo** inizia il file successivo su una nuova riga. Se il testo precedente termina già con un’interruzione di riga, non ne viene aggiunta un’altra. È adatto a registri giornalieri o elenchi.
- **Riga vuota** lascia almeno una riga vuota tra le sezioni. Usala per note o capitoli Markdown.
- **Nessun separatore** unisce direttamente il testo. Ad esempio, file contenenti `sun` e `rise` diventano `sunrise`.

Attiva le intestazioni con i nomi dei file per identificare l’origine di ogni sezione. Le interruzioni di riga esistenti sono mantenute. Quelle nuove usano LF. Con le intestazioni attive, ognuna inizia su una propria riga anche senza separatore.

## Codifica del testo e limiti

Aggiungi fino a 100 file per un totale di 20 MiB. Usa UTF-8 o UTF-16 con contrassegno di ordine dei byte (BOM). Lo strumento rimuove il BOM iniziale di ogni file e scrive UTF-8 senza BOM. Per codifiche precedenti usa prima il [convertitore di codifica del testo](/it/tools/text-encoding-converter/).

Questo strumento unisce testo semplice. Per mantenere una sola intestazione aggiungendo tabelle, usa [unisci file CSV](/it/tools/merge-csv-files/). Per ricostruire parti binarie numerate, usa lo [strumento per dividere e unire file](/it/tools/file-splitter-joiner/).

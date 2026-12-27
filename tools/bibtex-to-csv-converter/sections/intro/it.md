## Aprire un file BibTeX in Excel o Google Sheets

Esporta la libreria da Zotero o JabRef come file `.bib` in UTF-8 oppure usa la bibliografia di un progetto LaTeX. Trascina qui il file, controlla l’anteprima e scarica il CSV. Importalo usando la virgola come separatore. Imposta le colonne degli identificativi come testo per conservare gli zeri iniziali.

Ogni voce diventa una riga nell’ordine originale. Le chiavi di citazione ripetute restano in righe separate. Il convertitore funziona nel browser e accetta file fino a 10 MiB e tabelle fino a un milione di celle.

## Cosa succede ai campi BibTeX?

Per una voce che inizia con `@article{parks2024,`, le prime due colonne sono `citation_key` con il valore `parks2024` e `entry_type` con il valore `article`. I nomi dei campi diventano intestazioni di colonna minuscole. Un campo come `author = {Lee, Kim and Costa, Ana}` diventa una cella contenente **Lee, Kim and Costa, Ana**. I campi mancanti rimangono vuoti.

Le parentesi graffe o le virgolette esterne dei valori semplici vengono rimosse. Parentesi interne, comandi LaTeX, nomi di macro ed espressioni unite con `#` rimangono come testo. Il convertitore ignora commenti, definizioni `@string` e blocchi `@preamble`. Non espande le macro né eredita campi da altre voci. Un apostrofo iniziale protegge il testo che un foglio di calcolo potrebbe interpretare come formula.

## Esaminare i riferimenti per una revisione della letteratura

Filtra per anno o parole chiave, aggiungi una colonna per le decisioni di selezione e usa il [rimuovi duplicati CSV](../csv-duplicate-remover/) per controllare i DOI ripetuti. Controlla note e percorsi degli allegati prima di condividere. Conserva la bibliografia originale per le citazioni.

Per le esportazioni RIS usa il [convertitore da RIS a CSV](../ris-to-csv-converter/). Per creare un elenco di riferimenti formattato usa il [convertitore di bibliografia](../bibliography-converter/).

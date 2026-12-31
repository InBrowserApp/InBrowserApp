## Apri un mazzo Anki in un foglio di calcolo

Scegli un **mazzo Anki (.apkg)** per visualizzare un’anteprima delle note. Scarica il file CSV e importalo in Excel, Fogli Google o LibreOffice Calc scegliendo la codifica UTF-8 e la virgola come separatore. Durante l’importazione imposta il formato delle colonne su testo per conservare gli zeri iniziali ed evitare la conversione automatica in date.

Per impostazione predefinita, il convertitore estrae il testo dall’HTML. Ad esempio, `<b>Paris</b>` diventa **Paris**. Seleziona **Mantieni l’HTML originale** per conservare il codice salvato. Nessuna delle due modalità apre collegamenti esterni o scarica immagini.

## Perché le righe possono essere meno delle carte?

Anki memorizza le informazioni nelle note e genera le carte a partire da modelli. Una nota con **Parigi** e **Francia** può generare due carte per esercitarsi in entrambe le direzioni. Nel CSV occupa comunque una sola riga.

Nel CSV i campi compaiono nell’ordine in cui sono stati salvati, con le intestazioni `Field 1`, `Field 2` e così via, seguite dalla colonna `Tags`. I primi due campi corrispondono spesso al fronte e al retro, ma i tipi di nota personalizzati possono usare campi diversi. Le righe più corte vengono completate con celle vuote. Le etichette sono separate da spazi. I marcatori delle cancellazioni cloze rimangono nel testo. Un apostrofo iniziale protegge le celle che il foglio di calcolo potrebbe interpretare come formule.

## Cosa contiene il CSV?

Il convertitore legge i pacchetti di mazzi nei formati attuali e precedenti. Esclude i file multimediali, i modelli delle carte, l’assegnazione delle carte ai mazzi e la cronologia dei ripassi. Nei campi possono restare riferimenti ai contenuti multimediali, come i nomi dei file audio. Conserva il mazzo originale come copia di sicurezza.

Il file può occupare fino a 200 MiB e il database decompresso fino a 32 MiB, con un massimo di 50.000 note. Anche una singola nota molto grande o una tabella con molte colonne può superare i limiti. Se necessario, esporta da Anki mazzi più piccoli, uno alla volta e senza file multimediali.

Usa l’[editor CSV](../csv-editor/) per rinominare le colonne o [converti il CSV in un mazzo Anki](../csv-to-anki-converter/) per creare un nuovo mazzo di carte con fronte e retro.

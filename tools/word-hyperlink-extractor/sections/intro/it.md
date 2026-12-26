## Come estrarre collegamenti da un documento Word

Scegli un file `.docx` non crittografato fino a 32 MiB. Cerca un dominio, una frase o una parte del documento. Copia una destinazione, tutte quelle corrispondenti una per riga oppure scarica le righe corrispondenti in CSV. Il file originale resta invariato.

Per esempio, un contratto può mostrare **Visualizza condizioni** mentre la destinazione è `https://example.org/terms`. Cerca `example.org` per controllare ogni riferimento prima della pubblicazione. I collegamenti ripetuti restano separati per trovare ogni occorrenza.

## Trovare un collegamento in Word

La parte del documento è il nome interno del file. Il testo principale è generalmente in `word/document.xml`. Un’intestazione come `word/header1.xml` viene letta una volta anche se appare su più pagine. I paragrafi partono da 1 in ogni parte e includono paragrafi vuoti e celle delle tabelle. Descrivono la struttura salvata, non i numeri di pagina stampati.

## Quali collegamenti sono inclusi?

L’estrattore legge collegamenti Word standard nel testo principale, tabelle, intestazioni, piè di pagina, note a piè di pagina e note di chiusura. Una destinazione come `#Appendix` punta a un segnalibro nello stesso documento. I link email conservano `mailto:` e i percorsi relativi restano relativi.

Sono esclusi URL in testo normale, codici di campo, collegamenti direttamente associati a immagini o forme e testo eliminato. Per indirizzi visibili incolla il testo nell’[estrattore URL](/it/tools/url-extractor/). Per le note di revisione usa l’[estrattore di commenti Word](/it/tools/word-comment-extractor/).

Il browser non visita né verifica le destinazioni. Controllale prima dell’uso. L’esportazione CSV può aggiungere apostrofi per impedire l’esecuzione di formule nei fogli di calcolo. Copia direttamente una destinazione per mantenere il testo originale.

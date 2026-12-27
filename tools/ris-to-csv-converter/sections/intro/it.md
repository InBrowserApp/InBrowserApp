## Come aprire un file RIS in Excel

Esporta i riferimenti da una banca dati di ricerca o da un gestore come Zotero o EndNote. Scegli RIS e includi abstract e parole chiave se servono per la selezione. Rilascia qui il file UTF-8, controlla l’anteprima e scarica il CSV. In Excel o Google Fogli importalo come file separato da virgole. Imposta le colonne di identificativi e date come testo per conservare gli zeri iniziali e le date originali.

Ogni riferimento diventa una riga, inclusi i duplicati. Il convertitore funziona localmente e non cerca metadati mancanti. Il limite è 10 MiB per file e un milione di celle per tabella.

## Cosa significano le intestazioni?

Il CSV conserva i tag RIS originali a due caratteri come intestazioni. Un record inizia con `TY` (tipo) e termina con `ER`, che segna il confine e non ha una colonna. I campi comuni includono `TI` per titolo, `AU` per autore, `PY` per data di pubblicazione, `DO` per DOI, `AB` per abstract e `KW` per parole chiave.

Per esempio, due righe `AU` con **Lee, Kim** e **Costa, Ana** diventano **Lee, Kim | Costa, Ana** in una cella. Le righe continuate sono unite con spazi. I campi mancanti restano vuoti. Tag alternativi come `TI` e `T1` restano in colonne separate, anche se l’anteprima li mostra entrambi come titoli. Un apostrofo iniziale protegge il testo che il foglio di calcolo potrebbe interpretare come formula.

## Preparare una revisione della letteratura

Ordina il foglio per anno o aggiungi colonne per decisioni di inclusione e note. Conserva il file RIS come libreria originale. Per BibTeX o citazioni formattate usa il [convertitore bibliografico](/it/tools/bibliography-converter/). Per controllare DOI ripetuti prima della selezione prova il [rimuovi duplicati CSV](/it/tools/csv-duplicate-remover/).

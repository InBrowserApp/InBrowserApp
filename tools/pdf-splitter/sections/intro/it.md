## Dividi un PDF in capitoli o estrai le pagine selezionate

Apri un PDF e scegli **Dividi per segnalibri** per trasformare un manuale, un rapporto o un libro con segnalibri in file separati per capitolo. Per conservare solo alcune pagine, usa **Intervalli di pagine** o la griglia delle pagine. Entrambi i metodi funzionano localmente nel browser.

## Come dividere un PDF per segnalibri

1. Seleziona **Dividi per segnalibri**. Inizia dal livello 1 per i capitoli principali. Se il PDF contiene segnalibri annidati, il livello 2 include i capitoli e le relative sottosezioni.
2. Controlla i nomi dei file e gli intervalli di pagine. Ogni file termina subito prima dell’inizio del capitolo successivo. I numeri all’inizio dei nomi mantengono i file nell’ordine delle pagine, anche quando i titoli si ripetono.
3. Scegli **Crea ZIP**, poi **Scarica ZIP** per salvare i PDF separati.

Ad esempio, se un rapporto di 20 pagine ha segnalibri di capitolo alle pagine 3, 8 e 15, lo ZIP contiene le pagine preliminari 1–2 e tre capitoli alle pagine 3–7, 8–14 e 15–20. Segnalibri sulla stessa pagina producono una sola divisione. Un segnalibro a metà pagina fa iniziare il capitolo all’inizio di quella pagina.

Quando le pagine vengono copiate, i link diretti a pagine esterne a ciascun file risultante vengono rimossi. Un indice stampato può non avere segnalibri PDF. I link esterni e i segnalibri senza una pagina di destinazione vengono ignorati. Per definire l’inizio dei capitoli, aggiungi segnalibri nell’[Editor di segnalibri PDF](../pdf-bookmark-editor/) oppure inserisci tu gli intervalli.

## Come funzionano gli intervalli di pagine

Usa numeri di pagina e intervalli inclusivi separati da virgole. `1-3,5,8-10`
seleziona le pagine 1, 2, 3, 5, 8, 9 e 10. Una pagina può comparire una sola
volta nell'espressione, e gli intervalli decrescenti come `7-4` vengono
rifiutati così l'ordine di output resta chiaro e prevedibile.

Per un singolo PDF di output, le pagine selezionate vengono copiate in un nuovo
documento nell'ordine indicato dall'espressione dell'intervallo. Per più PDF di
output, "un file per intervallo" mantiene insieme ogni segmento inserito, mentre
"un file per pagina" crea un PDF separato per ogni pagina selezionata.

## Note sulla privacy

Il PDF viene elaborato localmente nel tuo browser e non viene caricato da questo
strumento. I link di download generati sono URL oggetto temporanei che esistono
solo nella scheda corrente. Controlla i file risultanti prima di condividerli,
perché le pagine copiate possono comunque contenere metadati incorporati,
annotazioni, valori di moduli o contenuti nascosti dal documento originale.

## Limitazioni

I PDF crittografati, protetti da password o danneggiati potrebbero non aprirsi
nella libreria PDF lato browser. Questo strumento copia le pagine in nuovi PDF,
ma non è uno strumento di oscuramento visivo e non garantisce la rimozione di
tutti i metadati del documento. Per oscuramento legale, correzioni di
accessibilità o ottimizzazione avanzata, usa un editor PDF dedicato dopo la
divisione.

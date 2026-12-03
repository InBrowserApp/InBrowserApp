## Confrontare l’attività di rete prima e dopo un rilascio

Confronta due esportazioni in formato HTTP Archive (HAR) per scoprire cosa cambia quando carichi la stessa pagina o ripeti la stessa azione. Trova le richieste aggiuntive dopo un rilascio, individua le chiamate API più lente o verifica se una nuova risorsa ha aumentato la quantità di dati trasferiti. Entrambe le acquisizioni vengono lette nel browser.

## Acquisire due file HAR

1. Apri gli strumenti per sviluppatori del browser e vai al pannello **Rete**. Svuota l’elenco delle richieste e ricarica la pagina o ripeti l’azione che vuoi misurare.
2. Esporta il log di rete in un file HAR. In Chrome, usa **Esporta HAR (sanificato)**.
3. Ripeti l’acquisizione dopo la modifica, con le stesse impostazioni di cache e di limitazione della rete. Carica l’acquisizione originale in **Prima** e la seconda in **Dopo**.

## Interpretare il confronto

Le richieste vengono abbinate in base al metodo HTTP e all’URL completo, inclusa la stringa di query. Se una richiesta compare più volte, la prima occorrenza viene abbinata alla prima dell’altra acquisizione, la seconda alla seconda e così via. Se cambiano il nome del file di una risorsa o la stringa di query, la nuova richiesta risulta aggiunta e quella precedente rimossa.

Ogni riga mostra la durata, le dimensioni trasferite della risposta e lo stato HTTP prima e dopo la modifica. Se la durata passa da 120 ms a 340 ms, vedrai +220 ms. Ordina per **Maggiore rallentamento** per vedere prima gli aumenti di durata o per **Maggiore aumento dei dati trasferiti** per trovare le risposte cresciute di più. Quando è disponibile, viene usata la dimensione trasferita registrata. Altrimenti si sommano le dimensioni registrate delle intestazioni e del corpo della risposta. Un trattino indica che il valore non è disponibile o che la richiesta è assente.

Le richieste possono sovrapporsi nel tempo. Confronta acquisizioni dello stesso flusso e ripeti la misurazione se una differenza potrebbe dipendere dalla cache, dalle condizioni della rete o dal traffico in background.

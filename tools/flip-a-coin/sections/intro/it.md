## Come giocare a testa o croce online

Decidi prima del lancio che cosa significa ciascun risultato. Per esempio, se esce testa inizia la tua squadra, se esce croce inizia l’altra. Tocca la moneta o seleziona **Lancia la moneta**. Se usi la tastiera, vai sul pulsante e premi la barra spaziatrice o Invio.

Il sole indica testa e la luna indica croce. La moneta grande mostra l’ultimo risultato. Scegli **Lancia 10 volte** o **Lancia 100 volte** per aggiungere una serie di lanci ai totali attuali. La cronologia mostra fino a dieci lanci, a partire dal più recente.

## La moneta è equilibrata?

Per ogni lancio viene generato un nuovo byte casuale tramite l’API Web Crypto del browser. Dei 256 valori possibili, metà dà testa e metà dà croce. L’animazione non influisce sul risultato.

A ogni lancio la probabilità di ottenere testa è del 50% e quella di ottenere croce è del 50%, anche dopo una serie di risultati identici. Prima di iniziare, la probabilità di ottenere testa cinque volte di seguito è di `1/32`. Se è già uscita testa cinque volte, la probabilità che esca testa al lancio successivo resta di `1/2`.

## Confrontare le percentuali osservate

Se esce testa 6 volte su 10 lanci, la percentuale osservata di testa è del 60%. All’aumentare dei lanci le percentuali tendono al 50%, ma non è garantita una divisione esatta a metà.

Seleziona **Azzera** per iniziare un nuovo esperimento. I risultati rimangono su questa pagina e vengono cancellati quando la ricarichi.

## Come estrarre dati dall’immagine di un grafico

Usa il digitalizzatore quando un articolo scientifico presenta un grafico X–Y e i dati originali non sono disponibili. Lo strumento ricava valori stimati di X e Y dai punti che selezioni in un grafico a linee o a dispersione. Puoi usarli per riprodurre la figura, confrontare i risultati o verificare un modello.

1. Apri una schermata o un’immagine con un solo grafico e con etichette leggibili sugli assi. Se la figura è in un PDF, acquisisci una schermata che includa entrambi gli assi.
2. Scegli la scala lineare o logaritmica per ciascun asse. Contrassegna X1 e X2 sull’asse orizzontale e Y1 e Y2 su quello verticale, poi inserisci il numero riportato a ogni tacca. Scegli tacche ben distanti tra loro per ottenere una maggiore precisione.
3. Seleziona **Inizia a selezionare i punti**. Fai clic al centro di un marcatore o segui la linea all’intervallo desiderato. Ingrandisci le zone più fitte ed elimina dalla tabella i punti posizionati male.
4. Seleziona **Scarica CSV**. Il file contiene le colonne `x` e `y` nell’ordine in cui hai selezionato i punti. Quando riutilizzi i dati, annota le unità degli assi e la figura da cui provengono.

## Come riconoscere un asse logaritmico

Valori come 0, 10, 20 e 30 a intervalli regolari indicano una scala lineare. Una distanza uguale tra 1, 10, 100 e 1000 indica una scala logaritmica. In fase di calibrazione, inserisci i valori stampati sull’asse, come 100. Su una scala logaritmica, un punto a metà strada tra 10 e 100 vale circa 31,6. Puoi combinare scale diverse, ad esempio un asse X lineare e un asse Y logaritmico.

## Da cosa dipende la precisione dei punti digitalizzati?

Usa un’immagine nitida e posiziona i marcatori di calibrazione al centro di tacche ben distanziate. Dopo la calibrazione, seleziona un’intersezione della griglia di cui conosci i valori per confrontarli, quindi rimuovi quel punto prima di esportare. Se le linee o i marcatori si sovrappongono, usa un CSV separato per ogni serie. Le coordinate sono stime di ciò che è visibile nella figura. La risoluzione dell’immagine, lo spessore delle linee e la precisione dei clic determinano quanto si avvicinano alle misure originali.

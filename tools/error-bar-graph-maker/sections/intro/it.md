## Crea un grafico con barre di errore dalle misurazioni

Incolla una tabella da un foglio di calcolo o apri un file CSV o TSV per rappresentare le misurazioni con barre di errore. Usa misurazioni ripetute per calcolare la media e la variabilità di ogni gruppo, oppure inserisci valori ed errori che hai già calcolato. Ogni punto indica un valore centrale misurato o calcolato. La linea con due trattini alle estremità mostra l’intervallo di errore.

## Prepara i dati

### Misurazioni ripetute

Seleziona **Misurazioni ripetute** e usa due colonne. Nella prima inserisci il nome del gruppo o un valore X numerico e nella seconda una misurazione. Per riportare tre misurazioni del gruppo A, inserisci un’intestazione come `Group,Measurement`, poi scrivi `A,8`, `A,10` e `A,12` su righe separate. Queste misurazioni danno una media di 10 e una deviazione standard campionaria di 2.

### Valori con errori già calcolati

Seleziona **Valori con errori** se conosci già il valore centrale e le dimensioni delle barre di errore. Una riga come `A,10,2` colloca il punto a 10 e le estremità della barra a 8 e 12. Con quattro colonne, `A,10,1,3` colloca le estremità a 9 e 13. Inserisci gli errori come distanze dal valore centrale, nella stessa unità della misurazione. Usa **Prima riga con intestazioni** per indicare se includere la prima riga nei dati.

## Scegli cosa rappresentano le barre di errore

Per le misurazioni ripetute, la **Deviazione standard campionaria (SD)** descrive quanto variano le singole misurazioni attorno alla loro media. L’**Errore standard della media (SEM)** stima la precisione della media ottenuta da misurazioni indipendenti. Lo strumento calcola il SEM dividendo la deviazione standard campionaria per la radice quadrata del numero di misurazioni. Se un gruppo contiene una sola misurazione, il grafico mostra il punto senza barra di errore.

Quando inserisci direttamente gli errori, usa **Etichetta delle barre di errore** per indicare cosa rappresentano le distanze nella tua analisi, ad esempio la deviazione standard o un intervallo di confidenza al 95%. Riporta nella relazione la definizione dell’errore e la numerosità del campione, così chi legge può interpretare gli intervalli.

## Imposta le etichette e la scala ed esporta il grafico

Usa **Categorie** per gruppi come controlli o trattamenti. Seleziona **Valori numerici** per posizionare tempi, dosi o altri numeri sull’asse X rispettando le distanze tra i valori. Imposta le etichette e le unità degli assi prima di esportare. Per esempio, inserisci Time e min per visualizzare Time (min) sull’asse X.

Scegli **Scarica PNG** per inserire il grafico in una relazione o in una presentazione, oppure **Scarica SVG** per mantenere modificabili i punti, gli assi e il testo. L’importazione, i calcoli e le esportazioni avvengono nel browser.

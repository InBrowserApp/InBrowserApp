## Calcolare il rischio relativo da una tabella 2×2

Confronta due gruppi indipendenti osservati nello stesso periodo. Inserisci il numero di eventi nella prima colonna e quello dei casi senza evento nella seconda. Conta ogni osservazione una sola volta. Il gruppo B è il riferimento. Puoi incollare due righe da un foglio di calcolo senza etichette né totali. I calcoli restano nel browser.

Supponi che 20 ordini su 100 del magazzino A siano arrivati in ritardo, contro 10 su 100 del magazzino B. Carica l’esempio o incolla questi conteggi.

```text
20 80
10 90
```

Il rischio di consegna in ritardo è del 20% in A e del 10% in B. Il rischio relativo è 2: il ritardo era due volte più probabile in A. La differenza assoluta è di 10 punti percentuali. Invertendo le righe si ottengono un rapporto di rischio di 0,5 e una differenza di −10 punti percentuali.

## Rapporto di rischio e odds ratio

Il rischio divide il numero di eventi per il totale del gruppo. Le odds dividono gli eventi per i non eventi. Nell’esempio l’odds ratio è `(20/80)/(10/90) = 2.25`. Le odds sono superiori del 125%, mentre il rischio è superiore del 100%. I due rapporti possono differire molto per eventi frequenti.

Se le osservazioni sono state selezionate in base all’esito, come in uno studio caso-controllo, le proporzioni delle righe generalmente non permettono di stimare i rischi nella popolazione. Per questo disegno usa l’odds ratio. Per osservazioni appaiate sugli stessi soggetti, considera il [test di McNemar](../mcnemar-test-calculator/).

## Leggere gli intervalli di confidenza al 95%

Il calcolatore usa il metodo logaritmico di Katz per il rischio relativo e quello di Woolf per l’odds ratio campionario. Ogni intervallo è calcolato sulla scala logaritmica e poi ritrasformato. Nell’esempio gli intervalli approssimati vanno da 0,987 a 4,05 per RR e da 0,994 a 5,09 per OR. Entrambi includono 1: nonostante le stime puntuali, i dati sono compatibili con l’assenza di differenza.

Una cella nulla impedisce il calcolo di entrambi gli intervalli. Il calcolatore conserva i conteggi originali senza aggiungere 0,5. Per piccoli campioni indipendenti, il [test esatto di Fisher](../fishers-exact-test-calculator/) fornisce un test esatto di associazione. Per stimare un singolo tasso di evento, usa il [calcolatore dell’intervallo di confidenza](../confidence-interval-calculator/).

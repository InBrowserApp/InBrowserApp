## Come calcolare il rendimento ponderato per il tempo

Il rendimento ponderato per il tempo (TWR o TWRR) misura la performance del portafoglio neutralizzando l’effetto dei versamenti e dei prelievi. Suddividi il periodo di investimento in corrispondenza di ogni flusso di cassa esterno. Per ciascun intervallo dividi il valore subito prima del flusso per il valore iniziale. Moltiplica tra loro i fattori di crescita e sottrai 1. Questo metodo è detto concatenamento geometrico.

Inserisci il saldo iniziale a parte. Incolla due colonne in ordine cronologico senza intestazioni né separatori delle migliaia. La prima indica il valore del portafoglio **immediatamente prima** del movimento di denaro. La seconda indica l’importo versato o prelevato. Un versamento aumenta il valore iniziale dell’intervallo successivo, mentre un prelievo lo riduce. Includi la valutazione finale con un flusso pari a 0 se alla fine non ci sono movimenti.

## Esempio con un versamento e un prelievo

Parti da **1.000** e inserisci queste righe usando sempre la stessa valuta.

```text
1100 900
1900 -400
1650 0
```

- Il portafoglio sale a 1.100, con un rendimento del 10%. Un versamento di 900 porta il saldo a 2.000.
- Il valore scende a 1.900, con un rendimento del −5%. Dopo un prelievo di 400 restano 1.500.
- Il valore finale è di 1.650, con un rendimento del 10% nell’ultimo intervallo.

Il rendimento cumulato è `1,10 × 0,95 × 1,10 − 1 = 14,95%`. Il guadagno in unità monetarie è `1650 − 1000 − (900 − 400) = 150`. Il calcolatore moltiplica i fattori prima di arrotondare.

## Quale rendimento confrontare?

Confronta il TWR con un indice di riferimento per le stesse date e con lo stesso trattamento di commissioni e dividendi. I dividendi reinvestiti e le compravendite all’interno del conto sono movimenti interni. Se una distribuzione viene pagata fuori dal conto, registrala come prelievo e includi l’importo nella valutazione immediatamente precedente al pagamento.

Il risultato copre l’intero periodo e non è annualizzato. Se hai soltanto le date e gli importi dei flussi e il valore finale, usa il [calcolatore XIRR](/it/tools/xirr-calculator/) per ottenere il rendimento annualizzato ponderato per il capitale. Gli estratti conto mensili non bastano per ottenere il TWR esatto se ci sono flussi tra due valutazioni. In assenza di flussi esterni, il [calcolatore del CAGR](/it/tools/cagr-calculator/) permette di annualizzare la crescita tra due valori.

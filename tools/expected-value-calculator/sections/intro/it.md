## Come si calcola il valore atteso di una distribuzione discreta?

Scrivi su ogni riga un esito possibile e la sua probabilità. Puoi incollare due colonne da un foglio di calcolo senza intestazioni né separatori delle migliaia. Indica le perdite con il segno meno. Puoi scrivere la probabilità `1/4` anche come `0,25` o `25%`. Per le percentuali includi il simbolo %.

Il valore atteso, o speranza matematica, **E(X) = Σ x · P(x)** è la media nel lungo periodo. Moltiplica ogni valore per la sua probabilità e somma i contributi. La media può anche non coincidere con nessuno degli esiti di una singola prova.

## Esempio con una probabilità mancante

Un banco al mercato perde 20 nei giorni di scarsa affluenza, guadagna 10 nei giorni normali e 60 nei giorni di grande affluenza. Inserisci queste tre righe usando `?` per la probabilità di un giorno di grande affluenza.

```text
-20 25%
10 1/2
60 ?
```

Le probabilità note sommano a 0,75. La probabilità mancante è **0,25**, quindi i tre contributi sono −5, 5 e 15. Il guadagno giornaliero atteso è **15**, anche se in nessun giorno il banco guadagna esattamente 15.

## Che cosa indicano la varianza e la deviazione standard?

La varianza è la media dei quadrati degli scarti da E(X), ponderata con le rispettive probabilità. Nell’esempio **Var(X) = 825**. La deviazione standard è la radice quadrata della varianza e vale circa **28,72**, nella stessa unità di misura del guadagno. A parità di valore atteso, due alternative possono avere dispersioni molto diverse.

Il calcolatore verifica la somma con frazioni esatte prima di arrotondare i risultati visualizzati. Per tre esiti equiprobabili, inserisci `1/3` tre volte. Con tre valori di `0,333` la somma è solo 0,999. Se hai pesi relativi o frequenze, usa il [calcolatore di media ponderata](../weighted-average-calculator/). Per le distribuzioni normale, binomiale o di Poisson, usa il [calcolatore di distribuzioni di probabilità](../probability-distribution-calculator/).

## Come calcolare una matrice di correlazione

Copia le colonne da un foglio di calcolo con i nomi nella prima riga. Ogni riga deve contenere una singola osservazione, ad esempio vendite e meteo dello stesso giorno. Escludi date, ID e altre etichette. Senza intestazioni, disattiva l’opzione della prima riga per usare A, B, C e così via. Se usi la virgola decimale, separa le colonne con tabulazioni o punti e virgola.

Leggi la cella all’incrocio tra due variabili. Nei sei giorni dell’esempio la correlazione di Pearson tra temperatura e vendite di bevande fredde è circa **0,951**, mentre per le bevande calde è **−0,922**. La matrice è simmetrica. La diagonale confronta ciascuna colonna con sé stessa.

## Pearson o Spearman?

La **r di Pearson** misura l’associazione lineare. La somma dei prodotti degli scarti appaiati dalle rispettive medie si divide per la radice quadrata del prodotto delle due somme degli scarti al quadrato. Un solo valore anomalo può alterare molto il risultato. Esamina il grafico a dispersione di una coppia nel [calcolatore di regressione lineare](../linear-regression-calculator/).

La **ρ di Spearman** misura con quale regolarità una variabile cresce o decresce all’aumentare dell’altra. Applica la formula di Pearson ai ranghi e assegna ai valori uguali il rango medio. Nel confronto con le vendite di bevande fredde, i due giorni a 22 gradi hanno entrambi rango 4,5.

## Cosa indicano colori e numerosità campionarie?

Valori vicini a +1 indicano una forte relazione positiva, quelli vicini a −1 una forte relazione negativa. Lo zero può nascondere una relazione curva. La correlazione da sola non dimostra causalità.

Ogni cella usa solo le righe con entrambi i valori e ricalcola i ranghi su quelle righe. Il numero di visitatori mancante riduce a cinque le osservazioni per le coppie interessate. Con due sole osservazioni e valori diversi per entrambe le variabili il coefficiente è sempre +1 o −1. Controlla **n** prima di trarre conclusioni. La correlazione con una colonna costante non è definita.

Copia i coefficienti in un foglio di calcolo o scarica il CSV. I nomi delle colonne sono inclusi e i valori non definiti restano vuoti. Confronta la dispersione delle variabili con il [generatore di box plot](../box-plot-maker/).

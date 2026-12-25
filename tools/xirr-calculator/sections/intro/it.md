## Calcolare il TIR.X con le date dei movimenti

Il TIR.X (XIRR) misura il rendimento annualizzato ponderato per il capitale investito. Tiene conto della data e dell’importo di ogni movimento. Un versamento di luglio ha meno tempo per generare un rendimento rispetto a uno di gennaio.

Incolla due colonne senza intestazione, prima la data e poi l’importo. Usa una sola valuta. Inserisci acquisti e commissioni con il segno meno, prelievi e distribuzioni come importi positivi. Se detieni ancora l’investimento, aggiungi il valore di mercato come importo positivo alla data di valutazione. Escludi i dividendi reinvestiti che non sono mai usciti dal conto.

## Esempio con un versamento aggiuntivo

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Hai investito 1.500 e alla fine hai 1.650. Il guadagno di 150 è il 10% del capitale investito. Il TIR.X è circa il **12,0487%** perché il secondo versamento è rimasto investito per soli 184 giorni. In Excel o Fogli Google in italiano, con le date in A1:A3 e gli importi in B1:B3, usa `=TIR.X(B1:B3;A1:A3)`.

## Come incidono le date sul risultato

XIRR cerca il tasso annuo `r` che rende nulla la somma di `importo / (1 + r)^(giorni / 365)`. I giorni si contano dal primo flusso di cassa. Si include il 29 febbraio e il divisore resta 365. Un investimento di breve durata può dare un tasso annualizzato molto elevato.

Le righe vengono ordinate per data. I totali includono i singoli movimenti. Il tasso e i giorni trascorsi si basano sui saldi giornalieri diversi da zero. Il calcolatore accetta versamenti netti seguiti da incassi netti. L’alternanza dei segni può produrre più tassi o nessuna soluzione.

Per flussi a intervalli regolari usa il [calcolatore TIR](/tools/irr-calculator/). Se conosci solo il valore iniziale e quello finale, prova il [calcolatore CAGR](/tools/cagr-calculator/). Tutti i calcoli avvengono nel browser.

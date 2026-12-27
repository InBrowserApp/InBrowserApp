## Quanti visitatori servono per un test A/B?

Usa un tasso di conversione recente per A. Per B inserisci il tasso che rappresenta la più piccola variazione che vale la pena rilevare. Se il 10% dei visitatori si iscrive e un aumento relativo del 20% giustificherebbe il lancio, inserisci 10 e 12. L’effetto minimo rilevabile (MDE) è di **2 punti percentuali**. È possibile anche un obiettivo inferiore.

Con significatività del 5% e potenza dell’80%, questo esempio richiede circa **3.841 visitatori per variante**, ovvero 7.682 in totale. Con 1.000 nuovi visitatori idonei al giorno tra le due varianti, prevedi almeno 8 giorni di raccolta. Conta ogni visitatore una sola volta. Lascia vuoto il traffico giornaliero se ti serve solo la dimensione del campione.

## Cosa significano potenza e significatività

Con una potenza dell’80%, circa 80 test comparabili su 100 rileverebbero una differenza se i tassi reali corrispondessero ai due valori inseriti. Un livello di significatività del 5% comporta circa 5 falsi positivi su 100 test quando i tassi sono uguali. Aumentare la potenza, ridurre il livello di significatività o cercare una variazione più piccola richiede più traffico.

La stima presuppone un esito binario per visitatore indipendente, assegnazione casuale in parti uguali e dimensione del campione fissa. Lascia ai visitatori il tempo di convertire dopo l’inclusione e considera gli andamenti settimanali del traffico. Controllare ripetutamente i risultati e fermarsi al primo valore p piccolo aumenta il tasso di falsi positivi. Dopo aver raccolto le osservazioni previste, usa il [calcolatore di significatività per test A/B](../ab-test-significance-calculator/).

## Formula della dimensione del campione per due proporzioni

Siano `a` e `b` i due tassi espressi come proporzioni e `m = (a + b) / 2`. Per ogni variante arrotonda l’espressione seguente al numero intero di visitatori superiore.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

I quantili della normale standard sono calcolati a `1 − α/2` per z₁ e alla potenza desiderata per z₂. Questa approssimazione normale bilaterale non usa la correzione di continuità. Se in un gruppo sono previste meno di 10 conversioni o mancate conversioni, la stima non viene mostrata. Per la precisione di una singola proporzione di un sondaggio, usa il [calcolatore della dimensione del campione per sondaggi](../survey-sample-size-calculator/).

## Come calcolare la reattanza capacitiva e induttiva

Scegli **Condensatore** o **Induttore**, seleziona la grandezza cercata e inserisci i due valori noti. Per un segnale sinusoidale, la reattanza descrive come un componente si oppone alla corrente alternata accumulando e restituendo energia. Il suo modulo si misura in ohm (Ω).

- **Condensatore** — `X_C = 1 / (2πfC)`. Un condensatore da 100 nF presenta circa 1.591,55 Ω di reattanza a 1 kHz e solo 159,15 Ω a 10 kHz. Usa il [calcolatore del codice dei condensatori](../capacitor-code-calculator/) per leggere una marcatura come 104.
- **Induttore** — `X_L = 2πfL`. Un induttore da 10 mH presenta circa 62,83 Ω di reattanza a 1 kHz; a 10 kHz sale a 628,32 Ω.

Le formule usano la frequenza `f` in hertz, la capacità `C` in farad e l’induttanza `L` in henry. Controlla l’unità accanto a ogni valore. Un microfarad (µF) equivale a 1.000 nanofarad (nF).

## Trovare il valore di un componente o la frequenza

Per ottenere ad esempio 100 Ω di reattanza capacitiva a 1 kHz, scegli **Capacità** e inserisci i due valori. La capacità necessaria è circa 1,592 µF. Un induttore con lo stesso modulo di reattanza a quella frequenza richiederebbe circa 15,92 mH.

Per trovare la frequenza usa `f = 1 / (2πCX_C)` per un condensatore oppure `f = X_L / (2πL)` per un induttore.

## Perché l’impedenza di un condensatore ha segno meno?

Il calcolatore usa moduli positivi. Nella consueta convenzione fasoriale, un condensatore ha impedenza `Z = −jX_C` e un induttore `Z = +jX_L`. L’unità immaginaria `j` descrive lo sfasamento di un quarto di ciclo. In un circuito in serie queste reattanze opposte possono annullarsi. Esplora la risonanza con il [calcolatore di diagrammi di Bode RC e RLC](../rc-rlc-bode-plot/).

In regime continuo stazionario un condensatore ideale si comporta come un circuito aperto e un induttore ideale come un cortocircuito. Usa qui una frequenza positiva. I componenti reali hanno resistenza ed effetti parassiti, soprattutto vicino all’autorisonanza. Controlla la curva di impedenza del produttore quando scegli un componente fisico.

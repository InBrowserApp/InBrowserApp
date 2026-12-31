## Quanti punti Elo puoi guadagnare o perdere?

Inserisci i punteggi Elo prima della partita e scegli un fattore K per ogni giocatore. Leggi la riga corrispondente alla vittoria di A, alla patta o alla vittoria di B. Ogni cella mostra il nuovo Elo e la variazione in punti. Scambia i giocatori per vedere lo stesso incontro dal punto di vista dell’avversario.

Ad esempio, se A ha 1.600 punti e B ne ha 1.400, il punteggio atteso di A è circa il **75,97%**. Con K pari a 20 per entrambi, A guadagna **4,81** punti se vince, ne perde **5,19** se patta o **15,19** se perde. Se i fattori K coincidono, la variazione di B ha lo stesso valore assoluto e segno opposto.

## Punteggio atteso e formula Elo

Per due punteggi Elo A e B, il punteggio atteso di A è `E = 1 / (1 + 10^((B − A) / 400))`. Quello dell’altro giocatore è `1 − E`. Due giocatori con lo stesso Elo hanno un punteggio atteso di mezzo punto ciascuno. Quando la patta è possibile, il punteggio atteso comprende metà della probabilità di patta e da solo non permette di determinare la probabilità di vittoria.

Una vittoria vale 1 punto, una patta 0,5 e una sconfitta 0. La variazione dell’Elo è `K × (score − E)`, dove score indica i punti ottenuti nella partita. Somma la variazione all’Elo iniziale. A parità di risultato, un fattore K più alto produce una variazione maggiore. Con fattori K diversi i punti guadagnati e persi possono differire.

## Quale fattore K usare?

Usa il valore stabilito dal tuo circolo o dal regolamento della competizione. L’esempio usa 20. Il calcolatore applica la scala di 400 punti senza porre un limite alla differenza di Elo. A fine calcolo i valori visualizzati vengono arrotondati a due decimali. Una variazione molto piccola può essere arrotondata a zero.

Le classifiche ufficiali degli scacchi possono prevedere tabelle di punteggio, limiti e aggiornamenti periodici basati sulle partite del periodo di valutazione. Alcune piattaforme online usano Glicko o altri sistemi. Per un evento del circolo puoi anche creare un [calendario del torneo](../tournament-bracket-scheduler/) e usare l’[orologio per scacchi](../online-chess-clock/).

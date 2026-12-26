## Convertire le ore lavorate in ore decimali

Incolla una durata per riga. Puoi combinare ore e minuti, ore con secondi e ore decimali nella stessa colonna. Copia una colonna dei risultati nel foglio di calcolo. Le righe vuote restano al loro posto e ogni riga viene convertita separatamente.

Per esempio, **7:30 sono 7,5 ore** perché 30 minuti sono mezz’ora. Inserire 7,30 come decimale significa 7 ore e 18 minuti. I due punti separano le unità di tempo; il separatore decimale indica una frazione d’ora.

## Come convertire in entrambe le direzioni

- **Da tempo a decimale**: dividi i minuti per 60 e i secondi per 3.600, poi aggiungi entrambi alle ore. Per `2:15:36` il risultato è `2 + 15/60 + 36/3600 = 2,26` ore.
- **Da decimale a tempo**: moltiplica per 3.600 e arrotonda al secondo più vicino. Per 7,25 ore, 26.100 secondi diventano `7:15:00`.
- **Turni lunghi e correzioni**: `27:15` dà 27,25 ore. Una detrazione di `-0:30` dà −0,5 ore. Nei fogli di calcolo usa il formato durata `[h]:mm:ss` per mostrare oltre 24 ore.

## Arrotondamento per fatturazione e buste paga

La colonna decimale usa al massimo il numero di cifre scelto. Quattro cifre preservano i secondi interi nella conversione inversa. Con due cifre, un minuto diventa 0,02 ore, che riconvertite danno 72 secondi. La colonna tempo usa sempre il valore originale.

Per un totale usa il [sommatore di tempi](/it/tools/time-adder/) prima di arrotondare. Per orari di inizio e fine con pause usa il [calcolatore ore lavorate](/it/tools/work-hours-calculator/).

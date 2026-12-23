## Come sommare i decibel

Due ventilatori indipendenti che producono ciascuno 60 dB alla scrivania danno insieme circa **63,01 dB**. Dieci ventilatori uguali danno 70 dB. I decibel usano una scala logaritmica, quindi raddoppiare l’energia sonora aggiunge circa 3 dB. Questo non significa che il suono sembri due volte più forte.

Inserisci il livello di ogni sorgente da sola nella stessa posizione di ascolto. Aggiungi righe per altre sorgenti. Il calcolatore converte ogni livello in un rapporto lineare, somma i rapporti e li riconverte in decibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

Una sorgente più silenziosa può incidere poco. Combinando 70 dB e 60 dB si ottengono circa 70,41 dB, solo 0,41 dB sopra la sorgente più forte.

## Come sottrarre il rumore di fondo

Misura il totale con l’apparecchio in funzione, poi spegnilo e misura il fondo senza spostare il fonometro. Con un totale di 65 dB e un fondo di 60 dB, la differenza è 5 dB, ma il solo apparecchio contribuisce circa **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Il totale deve superare il fondo. Una differenza inferiore a 3 dB rende la stima sensibile agli errori di misura. Riprova quando la stanza è più silenziosa.

## Quali misure posso combinare?

Usa sorgenti indipendenti e simultanee con riferimento, ponderazione in frequenza e tempo di media comuni. Ad esempio, mantieni tutte le misure in dB(A) e interpreta il risultato in dB(A). Evita di mescolare misure ponderate A e C.

Segnali sincronizzati in fase possono rafforzarsi o annullarsi. Le misure effettuate in periodi successivi richiedono una media temporale per il calcolo dell’esposizione. Per le misure ambientali consulta il [calcolatore del tempo di riverbero](/it/tools/reverberation-time-calculator/) e il [calcolatore dei modi della stanza](/it/tools/room-mode-calculator/).

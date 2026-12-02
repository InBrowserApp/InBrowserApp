## Stima il tempo di riverberazione di una stanza

L’RT60 è il tempo necessario perché il livello sonoro scenda di 60 dB dopo che la sorgente smette di emettere. Inserisci **Lunghezza**, **Larghezza** e **Altezza** interne di una stanza rettangolare in metri o piedi. Assegna un coefficiente di assorbimento acustico a **Pavimento**, **Soffitto** e **Pareti**. Le stime e le curve di decadimento si aggiornano quando modifichi i valori.

## Scegli i coefficienti di assorbimento

Un coefficiente di 0 rappresenta una superficie perfettamente riflettente. Un valore di 1 indica un assorbimento completo. Usa i valori delle schede tecniche per la stessa banda d’ottava, per esempio quella di 500 Hz. Il campo delle pareti vale per tutte e quattro le pareti. Se combini più materiali, calcola la media dei coefficienti ponderata per l’area di ciascuno. In una stanza di 6 × 4 × 2,7 m con coefficienti di 0,15 per il pavimento, 0,10 per il soffitto e 0,20 per le pareti, l’area di assorbimento equivalente è di 16,8 m². Le stime sono circa 0,62 s con Sabine e 0,57 s con Eyring.

## Confronta le stime di Sabine ed Eyring

Sabine stima l’RT60 con `0,161 × V / A`, dove `V` è il volume in metri cubi e `A` è la somma delle aree di ciascuna superficie moltiplicate per il rispettivo coefficiente. Eyring usa `0,161 × V / [−S × ln(1 − A/S)]`, dove `S` è l’area totale delle superfici. I valori sono vicini con un assorbimento medio basso e si allontanano all’aumentare dell’assorbimento. Ogni curva di decadimento mostra il livello relativo da quando la sorgente smette di emettere fino a −60 dB.

## Comprendi il modello della stanza

Entrambe le formule assumono che il suono si diffonda in tutta la stanza e che l’assorbimento sia distribuito sulle sue superfici. Il calcolo considera l’assorbimento delle superfici in una sola banda di frequenza. L’assorbimento dovuto all’aria è escluso. In una stanza reale, il suono può decadere a velocità diverse a seconda della frequenza o della posizione, soprattutto vicino a una risonanza a bassa frequenza. Confronta diversi trattamenti acustici con la stima e verifica il risultato finale con una misurazione nella stanza.

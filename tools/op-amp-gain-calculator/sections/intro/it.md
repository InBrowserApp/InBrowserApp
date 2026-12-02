## Calcola il guadagno di un operazionale o scegli la resistenza di retroazione

Seleziona un amplificatore invertente, un amplificatore non invertente o un inseguitore di tensione. Scegli **Guadagno ad anello chiuso** per calcolare il guadagno da due resistenze, oppure **Resistenza di retroazione** per trovare il valore che dà il guadagno desiderato. Lo schema indica, a seconda del circuito, la resistenza d’ingresso Rᵢₙ, la resistenza di riferimento Rg e la resistenza di retroazione Rf. L’inseguitore di tensione collega l’uscita direttamente all’ingresso invertente e ha un guadagno unitario.

L’amplificatore invertente ha un guadagno con segno pari a −Rf/Rᵢₙ. L’amplificatore non invertente ha un guadagno pari a 1 + Rf/Rg. Per esempio, una resistenza di riferimento da 10 kΩ e una di retroazione da 90 kΩ danno un guadagno non invertente di 10 V/V. Con un riferimento di 0 V, un ingresso di 0,2 V dà un’uscita ideale di 2 V.

## Imposta il riferimento e verifica l’escursione dell’uscita

I circuiti con resistenze usano la formula Vout = Vref + A × (Vin − Vref), dove A è il guadagno con segno. Nel circuito invertente, Vref è collegata all’ingresso non invertente. Nel circuito non invertente, Rg è collegata a Vref. Imposta il riferimento a 0 V per un circuito riferito a massa oppure inserisci la tensione di polarizzazione prevista.

Imposta il limite inferiore e quello superiore per l’escursione dell’uscita del dispositivo con il carico previsto. Il calcolatore mostra la tensione di uscita ideale e applica il limite corrispondente se questa tensione esce dall’intervallo impostato. Per esempio, se l’uscita ideale è di 6 V e il limite superiore è di 4,5 V, l’uscita limitata è di 4,5 V. Consulta la scheda tecnica del dispositivo per verificare l’escursione di uscita con la tensione di alimentazione e il carico in uso.

## Che cosa include il modello ideale

Il calcolatore usa una retroazione resistiva ideale e i limiti di uscita impostati. La resistenza di retroazione si calcola esattamente dal guadagno desiderato prima di arrotondare il risultato per mostrarlo. Se scegli un valore commerciale vicino, inseriscilo nel calcolo del guadagno per verificarne il risultato. Controlla separatamente l’intervallo di tensione di modo comune in ingresso, la tensione di offset, la larghezza di banda, la velocità massima di variazione dell’uscita e la corrente di uscita del componente reale.

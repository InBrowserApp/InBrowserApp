## Quanto spazio avrà il mio NAS?

Inserisci il numero di dischi attivi e la capacità riportata su ciascuno. Per esempio, quattro dischi da 8 TB offrono **32 TB** di capacità grezza. RAID 5 lascia **24 TB** utilizzabili (circa **21,83 TiB**) e tollera il guasto di un disco. RAID 6 e RAID 10 lasciano entrambi **16 TB**, ma tra i due solo RAID 6 garantisce la sopravvivenza al guasto di due dischi qualsiasi.

## Come i livelli RAID usano la capacità

Per **N** dischi uguali di capacità **S**, l’efficienza di archiviazione è la capacità utilizzabile divisa per la capacità grezza **N × S**.

- **RAID 0** distribuisce i dati tra i dischi. Tutti gli **N × S** sono utilizzabili, ma la perdita di un disco può distruggere l’array.
- **RAID 1** memorizza gli stessi dati su ogni disco. Questo calcolatore ipotizza un mirror multiplo: ottieni **S** e puoi perdere fino a **N − 1** dischi. Alcuni controller supportano solo mirror a due dischi.
- **RAID 5** usa una parità distribuita equivalente a un disco, lasciando **(N − 1) × S**. **RAID 6** usa una doppia parità e lascia **(N − 2) × S**.
- **RAID 10** distribuisce i dati tra coppie speculari, lasciando **N × S ÷ 2**. La perdita di entrambi i dischi di una coppia può distruggere l’array.

## Perché il sistema mostra meno spazio?

I produttori considerano **1 TB** pari a mille miliardi di byte. Un **TiB** contiene **1.099.511.627.776 byte**. Lo stesso spazio è quindi espresso con un numero inferiore in TiB. Metadati del file system, partizioni di sistema e snapshot possono ridurre ulteriormente lo spazio disponibile.

Prima di acquistare i dischi, verifica le configurazioni supportate dal dispositivo. Dischi di dimensioni diverse e array ibridi specifici del produttore possono dare risultati diversi. RAID non sostituisce un backup separato contro eliminazioni o ransomware. Usa il [calcolatore del tempo di trasferimento](/tools/download-time-calculator/) per stimare la durata di un backup di rete.

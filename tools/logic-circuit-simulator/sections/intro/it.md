## Costruisci e prova un circuito logico digitale

Questo simulatore di porte logiche online ti permette di costruire un circuito combinatorio con interruttori di ingresso, porte logiche e indicatori di uscita. Funziona nel browser e mostra il risultato ogni volta che modifichi un ingresso o un collegamento.

1. Apri un esempio o scegli **Circuito vuoto**. Usa il selettore dei componenti per aggiungere un interruttore di ingresso, un indicatore di uscita o una porta logica.
2. Seleziona un pin di uscita a destra di un componente, poi un pin di ingresso a sinistra di un altro. Un’uscita può alimentare più ingressi. Se colleghi una nuova sorgente a un pin occupato, sostituisci il collegamento precedente.
3. Commuta gli interruttori di ingresso tra `0` e `1`. I valori si aggiornano subito nell’area di lavoro. Per rimuovere un collegamento, seleziona il pin di ingresso già collegato e scegli **Scollega**. Usa **Annulla modifica** per ripristinare una disposizione o un collegamento precedente.

## Prova il semisommatore e il sommatore completo

Un semisommatore somma due bit, `A` e `B`. Una porta XOR fornisce il bit di somma `S` e una porta AND fornisce il bit di riporto `C`. L’esempio iniziale parte con `A = 0` e `B = 1`, quindi `S = 1` e `C = 0`. Imposta entrambi gli ingressi a `1` per ottenere il risultato binario `10`. Il bit di somma diventa `0` e quello di riporto diventa `1`.

Il sommatore completo ha un terzo ingresso, il bit di riporto in ingresso `Cin`. Scegli **Sommatore completo** per vedere come due porte XOR, due porte AND e una porta OR combinano i tre ingressi e producono `S` e `Cout`. Imposta tutti e tre gli ingressi a `1` per ottenere sia il bit di somma sia il riporto in uscita a `1`.

## Che cosa indicano le porte logiche e i segnali?

- **AND** restituisce `1` quando entrambi gli ingressi sono alti. **OR** restituisce `1` quando almeno uno dei due è alto.
- **XOR** restituisce `1` quando i due ingressi sono diversi. **XNOR** restituisce `1` quando coincidono.
- **NOT** inverte il suo unico ingresso. **NAND** inverte il risultato di AND e **NOR** quello di OR.

Un trattino (`–`) indica un segnale sconosciuto. Cerca un pin di ingresso scollegato a monte. Alcune porte riescono a determinare l’uscita da un solo ingresso, come AND quando uno dei suoi ingressi è a `0`. Il simulatore valuta la logica combinatoria con propagazione immediata. Gli anelli di retroazione sono bloccati perché possono dipendere dallo stato precedente.

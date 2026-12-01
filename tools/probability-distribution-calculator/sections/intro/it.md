## Scegliere una distribuzione di probabilità

Usa la **distribuzione normale** per una variabile continua che si può rappresentare con una curva a campana. La media `μ` individua il centro e la deviazione standard `σ` determina la dispersione. La distribuzione normale standard ha `μ = 0` e `σ = 1`.

Usa la **distribuzione binomiale** per contare i successi in `n` prove indipendenti con la stessa probabilità di successo `p`. Usa la **distribuzione di Poisson** per contare gli eventi in un intervallo di tempo o di spazio quando gli eventi sono indipendenti e si verificano con frequenza media costante. Il parametro `λ` è il numero atteso di eventi nell’intervallo.

## Inserire l’evento e i limiti

Scegli **Al massimo** per trovare `P(X ≤ x)`, **Almeno** per trovare `P(X ≥ x)` o **Tra** per trovare `P(a ≤ X ≤ b)`. Per le distribuzioni binomiale e di Poisson, inserisci limiti interi. Gli estremi sono inclusi, quindi tra 2 e 4 comprende 2, 3 e 4. **Esattamente** dà la probabilità di un solo conteggio.

Per la distribuzione normale, i limiti possono essere decimali. Essendo una distribuzione continua, la probabilità di un singolo punto è zero, quindi includere un estremo non cambia la probabilità. Il risultato è mostrato come probabilità da 0 a 1 e come percentuale.

## Esempi svolti

- **Normale.** Con `μ = 0` e `σ = 1`, la probabilità tra `−1` e `1` è circa `0,68268949`, pari al `68,268949%`.
- **Binomiale.** Con `n = 10` e `p = 0,5`, la probabilità di ottenere esattamente `5` successi è `0,24609375`, pari al `24,609375%`.
- **Poisson.** Con `λ = 3`, la probabilità di avere al massimo `2` eventi è circa `0,42319008`, pari al `42,319008%`.

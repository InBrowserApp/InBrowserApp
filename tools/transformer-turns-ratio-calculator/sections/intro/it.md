## Come calcolare il rapporto di spire di un trasformatore

In un trasformatore ideale, il rapporto tra le spire degli avvolgimenti è uguale al rapporto tra le tensioni CA. Usa tensioni efficaci misurate ai capi degli avvolgimenti corrispondenti. Il calcolatore mostra sempre **prima il primario e poi il secondario**.

**Np / Ns = Vp / Vs**

N è il numero di spire e V la tensione. I pedici p e s indicano gli avvolgimenti primario e secondario. Un trasformatore **4:1** riduce la tensione a un quarto. Uno **1:4** la quadruplica. Un rapporto **1:1** lascia invariata la tensione ideale.

## Calcolare tensione o spire secondarie

- Con **200 spire primarie** e **50 secondarie**, il rapporto è **4:1**. Con **24 V** sul primario, la tensione secondaria è 24 × 50 / 200 = **6 V**.
- Per ottenere **5 V** da **24 V** con **200 spire primarie**, il numero ideale secondario è 200 × 5 / 24 ≈ **41,67 spire**. L’intero più vicino è **42**, che dà 24 × 42 / 200 = **5,04 V**.

Lascia vuoto il campo facoltativo se serve solo il rapporto. Le spire sono arrotondate all’intero positivo più vicino, per eccesso in caso di parità.

## Perché la tensione misurata può differire?

La resistenza degli avvolgimenti e la reattanza di dispersione influiscono sulla tensione sotto carico. Il calcolo non determina tensione operativa sicura, corrente nominale, dimensione del nucleo o isolamento. Per un circuito resistivo in CC usa il [calcolatore del partitore di tensione](/it/tools/voltage-divider-calculator/).

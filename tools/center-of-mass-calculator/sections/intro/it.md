## Inserire un elenco di masse puntiformi

Incolla le colonne di un foglio di calcolo senza intestazione. Inizia ogni riga con una massa positiva. Usa `m x` per una retta, `m x y` per un piano o `m x y z` per lo spazio. Il numero di colonne determina la dimensione. Le coordinate negative sono valide. Ometti i simboli delle unità e i separatori delle migliaia.

Misura tutte le posizioni dalla stessa origine. Per esempio, se le masse sono in chilogrammi e le posizioni in centimetri, la massa totale è in chilogrammi e le coordinate del centro sono in centimetri. Per includere una parte estesa, usa il suo centro di massa come posizione.

## Formula del centro di massa ed esempio

Ogni coordinata è una [media ponderata](../weighted-average-calculator/) che usa la massa come peso. Per la coordinata x, `x = Σ(mᵢ × xᵢ) / Σmᵢ`. Ripeti il calcolo per y e z se presenti.

Colloca 2 kg in (0, 0), 1 kg in (6, 0) e 3 kg in (0, 4). La massa totale è 6 kg. La coordinata x è `(2 × 0 + 1 × 6 + 3 × 0) / 6 = 1`. La coordinata y è `(2 × 0 + 1 × 0 + 3 × 4) / 6 = 2`. Il centro è in **(1, 2)**, anche se lì non si trova alcuna massa.

## Il centro di gravità è lo stesso punto?

In un campo gravitazionale uniforme, il centro di gravità coincide con il centro di massa. Per due masse uguali si trova nel [punto medio](../distance-and-midpoint-calculator/). Per masse diverse si trova più vicino a quella maggiore.

Per trovare il punto di equilibrio lungo una trave, inserisci ogni carico e la sua posizione con segno lungo la trave. Includi la trave stessa se la sua massa è rilevante. Il [calcolatore del momento torcente](../torque-calculator/) può aiutarti a verificare l’effetto di rotazione di una forza attorno a un fulcro.

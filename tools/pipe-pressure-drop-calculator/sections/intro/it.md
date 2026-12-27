## Quanta pressione perde un tubo?

Inserisci una portata volumetrica nota, il diametro interno effettivo e la lunghezza rettilinea. Usa la rugosità assoluta in unità di lunghezza. La misura nominale può differire dal diametro interno e corrosione o depositi possono rendere più ruvido un tubo vecchio. Per una parete idraulicamente liscia inserisci rugosità zero.

Per esempio, 60 L/min di acqua a 20 °C in 10 m di tubo con diametro interno di 25 mm e rugosità di 0,0015 mm danno velocità media di circa 2,04 m/s. La caduta di pressione è **17,43 kPa**, pari a **1,78 m** d’acqua. Raddoppiare la lunghezza raddoppia la perdita a parità di portata.

## Equazione di Darcy–Weisbach

Dividi la portata per l’area della sezione per ottenere la velocità v. La caduta di pressione in pascal è `Δp = f × (L/D) × ρv²/2`, con lunghezza L e diametro D in metri, densità ρ in kg/m³ e velocità in m/s. Dividi per ρ e per 9,80665 m/s² per ottenere la perdita di carico in metri del liquido che scorre.

Il [numero di Reynolds](/it/tools/reynolds-number-calculator/) è `Re = ρvD/μ`. Converti la viscosità dinamica μ da mPa·s a Pa·s dividendo per 1.000. L’esempio usa 998,2 kg/m³ e 1,002 mPa·s. Per altri liquidi o temperature modifica entrambe le proprietà.

- Sotto 2.300 il fattore di attrito di Darcy è `64/Re`.
- Da 2.300 a 4.000 inclusi, le perturbazioni possono cambiare regime, quindi il calcolatore non mostra la perdita stimata.
- Sopra 4.000 il calcolatore risolve l’equazione di Colebrook usando Re e il rapporto tra rugosità e diametro. Il fattore di Darcy è quattro volte quello di Fanning.

## Sono incluse curve o variazioni di quota?

La stima riguarda il flusso stazionario e completamente sviluppato di un liquido newtoniano in un tubo circolare pieno a diametro costante. La rugosità relativa è limitata al 5%. Aggiungi separatamente le perdite di valvole e raccordi. Considera il dislivello con il [calcolatore della pressione idrostatica](/it/tools/hydrostatic-pressure-calculator/). Se conosci la velocità anziché la portata, usa il [calcolatore di portata nei tubi](/it/tools/pipe-flow-rate-calculator/).

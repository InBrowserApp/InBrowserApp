## Come misurare una bobina in aria

Usa una bobina cilindrica senza nucleo magnetico, con un solo strato di spire equidistanti. Misura il diametro medio **D** tra i centri del filo su due lati opposti. Un filo di 1 mm di diametro, isolante compreso, avvolto ben aderente a un supporto di 24,4 mm dà un diametro medio di **25,4 mm**. La lunghezza dell’avvolgimento **ℓ** è la distanza occupata dalle spire lungo l’asse, esclusi i terminali. È diversa dalla lunghezza del filo sul rocchetto.

Scegli la stessa unità di lunghezza per entrambe le dimensioni. Per stimare l’induttanza di una bobina esistente, seleziona «Induttanza» e conta le spire complete. Per progettare una bobina, seleziona «Numero di spire» e inserisci l’induttanza desiderata in nH, µH o mH.

## Formula di Wheeler per bobine a strato singolo

Con il raggio medio `r = D / 2` e la lunghezza dell’avvolgimento `ℓ` espressi in pollici, l’induttanza approssimativa in microhenry è `L = r² × N² / (9r + 10ℓ)`. Il calcolatore converte le misure metriche usando 25,4 mm per pollice.

Per una bobina con diametro di 1 pollice, lunghezza di 1 pollice e 20 spire si ottiene `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)`, cioè circa **6,90 µH**. A parità di diametro e lunghezza, raddoppiando le spire si quadruplica l’induttanza stimata.

## Quante spire servono per 10 µH?

Con le stesse dimensioni, ricavando N dalla formula si ottengono circa **24,08 spire**. A parità di lunghezza dell’avvolgimento, 24 spire danno circa 9,93 µH e 25 spire circa 10,78 µH. Regola la distanza tra le spire per mantenere costante la lunghezza dell’avvolgimento. Se il filo non ci sta, cambia le dimensioni e ripeti il calcolo. Il [convertitore di calibri AWG](/it/tools/awg-wire-size-converter/) indica il diametro del filo nudo. Lascia spazio per l’isolante.

## Quando misurare l’induttanza effettiva

L’approssimazione è più affidabile se la lunghezza dell’avvolgimento supera 0,4 volte il diametro. Poche spire, un’ampia spaziatura, metalli vicini e capacità parassite possono alterare il risultato. I nuclei di ferrite, gli avvolgimenti multistrato e le spirali piane richiedono modelli diversi. Per accordare un circuito, misura la bobina finita con un induttanzimetro e usa il valore misurato nel [calcolatore della frequenza di risonanza LC](/it/tools/lc-resonant-frequency-calculator/).

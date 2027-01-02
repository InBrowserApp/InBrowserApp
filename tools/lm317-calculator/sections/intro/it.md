## Quali resistori determinano la tensione di uscita del LM317?

Il LM317 mantiene circa 1,25 V tra OUT e ADJ. Collega R1 tra OUT e ADJ e R2 tra ADJ e massa. In R1 scorre una corrente di `1.25 / R1` ampere. Il pin di regolazione aggiunge una piccola corrente a quella che attraversa R2. Più alto è il valore di R2, maggiore è la tensione aggiuntiva dovuta a questa corrente.

- Per verificare una coppia di resistori, usa `Vout = 1.25 + R2 × (1.25 / R1 + Iadj)`.
- Per scegliere R2 in base alla tensione desiderata, usa `R2 = (Vout − 1.25) / (1.25 / R1 + Iadj)`.

Nelle formule usa ohm e ampere. Il calcolatore accetta microampere, quindi 50 µA equivalgono a 0,00005 A. Per un’uscita di 1,25 V, R2 vale zero e ADJ si collega direttamente a massa.

## Quanto ci si può avvicinare a 5 V?

Con R1 da 240 Ω e una corrente di regolazione tipica di 50 µA, per ottenere 5 V servono circa **713,15 Ω**. Il valore E24 più vicino è 680 Ω e dà **4,82567 V**. A parità di scarto il calcolatore sceglie la resistenza più bassa. Per avvicinarti di più al valore desiderato, prova il [calcolatore di combinazioni di resistori](../resistor-combination-calculator/) e verifica qui la coppia ottenuta.

Con R2 da 720 Ω, la formula semplificata dà 5 V se inserisci 0 µA. Con 50 µA gli stessi resistori danno **5,036 V**. Sono valori nominali. La tensione di riferimento, la corrente di regolazione e le tolleranze dei resistori influiscono sulla tensione misurata.

## Perché la tensione misurata può essere diversa?

La [scheda tecnica del LM317 di TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) indica che la corrente minima di carico richiesta può arrivare a 10 mA con una differenza di 40 V tra ingresso e uscita. Con R1 da 240 Ω, in R1 scorrono solo circa 5,21 mA. Se il carico aggiuntivo è insufficiente, la tensione di uscita può superare la stima.

Per mantenere la regolazione può servire un margine fino a 3 V tra la tensione di ingresso e quella di uscita. Verifica i limiti del componente per la differenza di tensione tra ingresso e uscita, la corrente di carico e la potenza. La potenza dissipata in calore dal regolatore è circa pari alla caduta di tensione moltiplicata per la corrente di carico. Usa il [calcolatore per dissipatori di calore](../heat-sink-calculator/) per stimare la temperatura di giunzione.

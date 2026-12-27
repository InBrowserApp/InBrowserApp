## Avstem en LC-krets

Velg størrelsen som skal beregnes, og skriv inn de to kjente verdiene. En spole på 10 µH og en kondensator på 100 pF resonerer for eksempel ved omtrent **5,033 MHz**. For å avstemme spolen til **5 MHz**, velg kapasitans og skriv inn 5 MHz og 10 µH. Den ideelle verdien er omtrent **101,32 pF**. Bruk [kalkulatoren for kondensatorkombinasjoner](../series-parallel-capacitor-calculator/) til å prøve verdier du har tilgjengelig.

## Hvordan fungerer LC-resonans?

Energi veksler mellom spolens magnetfelt og kondensatorens elektriske felt. Ved resonans er de to [reaktansenes absoluttverdier](../reactance-calculator/) like. En ideell seriekoblet LC-krets har impedans lik null ved resonans, mens en ideell parallellkoblet LC-krets har uendelig impedans.

- Resonansfrekvens i hertz — `f = 1 / (2π√(LC))`
- Induktans i henry — `L = 1 / ((2πf)²C)`
- Kapasitans i farad — `C = 1 / ((2πf)²L)`

Dobles bare én komponentverdi, deles frekvensen på √2. Dobles begge, halveres frekvensen.

## Hvor mye kan komponenttoleransene forskyve frekvensen?

Velg den symmetriske toleransen for hver komponent, eller sett den til 0 % for å holde verdien fast. For 10 µH ±5 % og 100 pF ±10 % er den laveste frekvensen omtrent **4,683 MHz** når begge verdiene er på maksimum. Den høyeste er omtrent **5,443 MHz** når begge er på minimum.

Dette er grensene for verste tilfelle i den ideelle modellen. Når en komponent beregnes, brukes den uavrundede verdien for området. Strøkapasitans, spoletap og belastning kan endre den målte responsen. Undersøk resistans og båndbredde med [RLC-bodediagrammet](../rc-rlc-bode-plot/).

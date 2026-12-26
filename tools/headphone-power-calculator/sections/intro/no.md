## Hvor mye effekt trenger hodetelefonene?

Finn følsomhet og nominell impedans for de kablede hodetelefonene. Velg enheten i spesifikasjonene. **dB/mW** angir lydtrykknivået (SPL) ved 1 milliwatt. **dB/V** ved 1 volt RMS. Valget bestemmer hvordan tallet tolkes, og resultatet viser tilsvarende verdi i den andre enheten. Hvis det bare står dB, spør produsenten om målingen ble gjort ved 1 mW eller 1 V.

Oppgi ønsket nivå og margin for korte topper. For eksempel krever 80 dB SPL med 20 dB margin en utgang som kan gi 100 dB SPL. Dette er et eksempel på dimensjonering. Langvarig eksponering for høye nivåer kan skade hørselen.

## Fra følsomhet til milliwatt og volt

Ved 100 dB/mW og 32 Ω kreves **1 mW per kanal** for 100 dB SPL, omtrent 0,179 V RMS og 5,59 mA RMS. Tilsvarende følsomhet er 114,95 dB/V. Ved samme impedans trenger hodetelefoner på 100 dB/V 1 V RMS eller 31,25 mW for samme nivå.

La R være impedansen i ohm og L ønsket SPL pluss margin. For følsomhet S i dB/mW beregnes effekt P i milliwatt. For dB/V trekker du først fra `10 × log₁₀(1000 / R)` for å finne S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Sammenlign DAC eller hodetelefonforsterker

Sammenlign resultatet med forsterkerens effekt per kanal ved samme impedans. En oppgitt effekt ved 32 Ω viser ikke alene spenningen ved 300 Ω. Spenning og strøm er RMS-verdier for valgt nivå. Øyeblikkelige topper kan være høyere.

Anslaget behandler hodetelefonene som en resistiv last. Impedans og følsomhet kan variere med frekvens, passform og målemetode. Resultatet måler ikke faktisk eksponering og forutsier ikke voluminnstillingen. Bruk [Ohms lov-kalkulatoren](/no/tools/ohms-law-calculator/) for elektriske verdier eller [desibelkalkulatoren](/no/tools/decibel-calculator/) for uavhengige lydnivåer.

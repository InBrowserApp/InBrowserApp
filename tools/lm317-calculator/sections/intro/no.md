## Hvilke motstander bestemmer utgangsspenningen fra LM317?

LM317 holder spenningen mellom OUT og ADJ på omtrent 1,25 V. Koble R1 mellom OUT og ADJ og R2 mellom ADJ og jord. Gjennom R1 går det `1,25 / R1` ampere. Den lille strømmen fra ADJ går også gjennom R2. Jo større R2 er, desto mer merkbart blir det ekstra spenningsfallet.

- For å sjekke et motstandspar bruker du `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)`.
- For å velge R2 ut fra ønsket spenning bruker du `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)`.

Bruk ohm og ampere i formlene. I kalkulatoren oppgir du mikroampere, så 50 µA tilsvarer 0,00005 A. For en utgangsspenning på 1,25 V er R2 null, og du kobler ADJ direkte til jord.

## Hvor nær 5 V kan du komme?

Med R1 på 240 Ω og en typisk strøm fra ADJ på 50 µA må R2 være omtrent **713,15 Ω** for å få 5 V. Nærmeste E24-verdi er 680 Ω, som gir **4,82567 V**. Ligger to verdier like nær, velger kalkulatoren den laveste motstanden. Vil du komme nærmere målet, kan du bruke [kalkulatoren for motstandskombinasjoner](../resistor-combination-calculator/) og sjekke motstandsparet her.

Med R2 på 720 Ω gir den forenklede formelen 5 V når du oppgir 0 µA. Ved 50 µA gir de samme motstandene **5,036 V**. Dette er nominelle verdier. Referansespenningen, strømmen fra ADJ og motstandenes toleranser påvirker den målte utgangsspenningen.

## Hvorfor kan den målte utgangsspenningen avvike?

Ifølge [databladet fra TI for LM317](https://www.ti.com/lit/ds/symlink/lm317.pdf) kan kravet til minste belastningsstrøm være opptil 10 mA når forskjellen mellom inn- og utgangsspenningen er 40 V. Med R1 på 240 Ω går det bare omtrent 5,21 mA gjennom R1. Uten tilstrekkelig tilleggsbelastning kan utgangsspenningen bli høyere enn beregnet.

Regulatoren kan trenge en inngangsspenning som ligger opptil 3 V over utgangsspenningen. Sjekk tillatt spenningsforskjell mellom inngang og utgang, belastningsstrøm og effektgrenser for komponenten. Effekten som avgis som varme, er omtrent lik spenningsfallet ganger belastningsstrømmen. Bruk [kalkulatoren for kjøleribber](../heat-sink-calculator/) til å anslå overgangstemperaturen.

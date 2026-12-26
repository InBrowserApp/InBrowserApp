## Hvordan få 250 Ω med standardmotstander?

Anta at en krets trenger 250 Ω og at du har et E24-sett. Skriv inn `250`, velg Ω og deretter E24. Den nærmeste enkeltmotstanden er **240 Ω**, som er 4 % under målverdien. To standardkomponenter kan gi 250 Ω i begge koblingene.

- **Seriekobling** — Koble 120 Ω og 130 Ω etter hverandre. Resistansene summeres til 250 Ω.
- **Parallellkobling** — Koble 300 Ω og 1,5 kΩ mellom de samme to punktene. Multipliser resistansene og del på summen: `300 × 1500 ÷ (300 + 1500) = 250` Ω.

Kalkulatoren finner den minste absolutte forskjellen for hver kobling. Du kan bruke to like komponenter. Hvis flere par er like gode, foretrekkes paret med minst forskjell mellom verdiene. Sjekk strømmer og spenningsfall i [likestrømslaboratoriet](/no/tools/dc-circuit-lab/).

## Hvilken motstandsserie bør jeg velge?

Velg serien som passer til komponentene dine. E6, E12, E24 og E96 har henholdsvis 6, 12, 24 og 96 foretrukne verdier per dekade. E12 inneholder for eksempel 4,7 Ω, 47 Ω og 470 Ω. Søket bruker nominelle standardverdier fra 1 Ω til 10 MΩ. Identifiser en komponent ved hjelp av [fargekoden](/no/tools/resistor-color-code-calculator/) eller [SMD-merkingen](/no/tools/smd-resistor-code-calculator/).

## Hva betyr prosentvis avvik?

Trekk målverdien fra erstatningsresistansen, del på målverdien og multipliser med 100. Et negativt avvik betyr at resultatet er for lavt, og et positivt avvik at det er for høyt.

Ved 0 % stemmer de oppgitte nominelle verdiene nøyaktig. Den faktiske resistansen varierer med produksjonstoleranse og temperatur. Kontroller nødvendig toleranse og effekten som utvikles i hver motstand før du velger komponenter.

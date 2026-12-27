## Slik beregner du TSS for sykling

Oppgi funksjonell terskeleffekt (FTP) som gjaldt på turdatoen og normalisert effekt (NP) fra sykkelcomputeren eller treningsappen. Bruk tiden aktivitetens tidtaker var i gang, uten pauser. Du kan oppgi 90 minutter eller 1 time og 30 minutter. Tomme tidsfelt regnes som null.

For å importere en tur åpner du en FIT-aktivitet med én sykkeløkt. Kalkulatoren leser de lagrede øktfeltene `normalized_power` og `total_timer_time`. Du oppgir FTP separat. Noen enheter registrerer effektmålinger uten å lagre NP. Kalkulatoren rekonstruerer ikke NP fra målingene og bruker ikke gjennomsnittseffekt i stedet.

## Training Stress Score og intensitetsfaktor

Intensitetsfaktor (IF) er normalisert effekt delt på FTP. For å få effektbasert Training Stress Score (TSS), multipliserer du turens varighet i timer med IF i andre og deretter med 100.

For en tur på 90 minutter med 200 W NP og 250 W FTP er IF `200 ÷ 250 = 0.8`. Turen gir `1.5 × 0.8² × 100 = 96` TSS, eller 64 poeng per time. Én time på FTP gir 100 TSS. Korte, harde innsatser kan gi IF over 1. Beregningen bruker forholdstallet uten avrunding.

## Hvorfor kan resultatet avvike fra treningsappen?

Normalisert effekt legger større vekt på harde innsatser enn et enkelt gjennomsnitt. Forskjellen kan være stor på en kupert tur eller under intervaller. Kontroller FTP på turdatoen, hvordan pauser behandles og om appen beregner NP på nytt. Puls- og løpeskårer bruker andre metoder. To turer med samme TSS kan ha svært ulike intensitetsmønstre.

Se [formelen fra TrainingPeaks](https://www.trainingpeaks.com/learn/articles/estimating-training-stress-score-tss/). Bruk [kalkulatoren for effektsoner i sykling](/no/tools/cycling-power-zone-calculator/) til å gjøre FTP om til treningsområder, eller [eksporter FIT-målinger til CSV](/no/tools/fit-to-csv-converter/) for å undersøke registrert effekt.

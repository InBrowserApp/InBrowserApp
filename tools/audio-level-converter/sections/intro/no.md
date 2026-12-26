## Slik konverterer du dBu og dBV til volt

Sammenlign utgangsnivået fra et lydgrensesnitt med inngangsspesifikasjonen til en mikser eller forsterker. Oppgi nivået i den opprinnelige enheten. For å regne tilbake fra en måling endrer du RMS-spenningen.

Begge skalaene beskriver spenningsforhold. Omregneren bruker de vanlige avrundede referansene **0,775 V RMS for 0 dBu** og **1 V RMS for 0 dBV**. Noen spesifikasjoner bruker den historiske referansen på omtrent 0,7746 V for dBu, så de siste sifrene kan avvike.

- Fra dBu: `V RMS = 0,775 × 10^(dBu / 20)`.
- Fra dBV: `V RMS = 10^(dBV / 20)`.
- Fra spenning: `nivå = 20 × log₁₀(V RMS / referanse)`. Null volt har ikke et endelig desibelnivå.

## Hva er forskjellen på +4 dBu og −10 dBV?

Et profesjonelt nominelt linjenivå på **+4 dBu** er omtrent **1,228 V RMS**. Et vanlig forbrukernivå på **−10 dBV** er omtrent **0,316 V RMS**. Forskjellen er omtrent **11,79 dB** fordi referansespenningene er ulike. Kontroller maksimalt inngangsnivå separat for å vurdere klipping.

## Les en sinusbølge på et oscilloskop

For en sinusbølge sentrert rundt null er toppspenningen RMS-spenningen ganget med `√2`. Topp-til-topp-spenningen er dobbelt så stor som toppen. En sinusbølge på **2 Vpp** har en topp på **1 V** og omtrent **0,707 V RMS**. Musikk og andre bølgeformer kan ha andre forhold.

Digitale dBFS-målinger trenger en kalibreringsverdi fra grensesnittet for å gi analog spenning. Lydtrykk i dB SPL avhenger også av transduseren. Bruk [Ohms lov-kalkulatoren](/no/tools/ohms-law-calculator/) med RMS-spenning og motstand for å anslå effekt i en resistiv last. For hodetelefonfølsomhet og lyttenivåer, se [hodetelefoneffektkalkulatoren](/no/tools/headphone-power-calculator/).

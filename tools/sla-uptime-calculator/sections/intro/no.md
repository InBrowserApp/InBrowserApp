## Hvor mye nedetid tillater 99,9 % tilgjengelighet?

En tjenestenivåavtale (SLA) kan love 99,9 % tilgjengelighet. For en tjeneste som kjører hele døgnet, gjenstår 0,1 % av måleperioden til avbrudd. Det tilsvarer **43 minutter og 12 sekunder** over 30 dager og **44 minutter og 38,4 sekunder** over 31 dager. Bruk antall dager i avtalen, inkludert 366 dager i et skuddår.

## Sammenlign en hendelse med målet

Velg en forhåndsinnstilling eller angi en prosent og antall dager. For faktisk tilgjengelighet legger du sammen minuttene tjenesten var utilgjengelig. Tell overlappende hendelser bare én gang. For eksempel gir 45 minutter nedetid på 30 dager omtrent 99,89583 % tilgjengelighet, **1 minutt og 48 sekunder over** grensen for et mål på 99,9 %.

- Tillatt nedetid i minutter = dager × 1 440 × (1 − målprosent / 100).
- Faktisk tilgjengelighet (%) = 100 × (1 − nedetid i minutter / totalt antall minutter).

Legg sammen avbrudd med [tidskalkulatoren](../time-adder/). Del sekunder på 60 for å få minutter. La nedetidsfeltet stå tomt for å sammenligne mål uten en hendelse.

## Hva regnes som nedetid?

Beregningen forutsetter kontinuerlig drift hele døgnet. Sjekk hvordan leverandøren håndterer planlagt vedlikehold, delvise avbrudd og unntatte perioder. En avtale basert på vellykkede forespørsler krever i stedet antall forespørsler. For en frist som bare løper i kontortiden, bruk [kalkulatoren for arbeidstid](../business-hours-calculator/).

## Slik beregner du et passivt toveis delefilter

Oppgi delefrekvensen i hertz og impedansen til hvert høyttalerelement i ohm. Har du impedanskurver, kan du bruke absoluttverdien av impedansen nær delefrekvensen som et anslag. Nominell impedans er et grovt utgangspunkt. Likestrømsmotstanden du måler med et multimeter, kan være ganske annerledes.

Begge grenene kobles til samme utgang på forsterkeren. De to sirklene til venstre i hvert skjema er inngangsklemmene. Rektangelet til høyre viser elementet som en motstand. En spole (L) i serie med basselementet demper høye frekvenser. En kondensator (C) i serie med diskantelementet demper lave frekvenser. I filtre av andre orden kobles det i tillegg en komponent parallelt med hvert element.

## Hvilket filter bør du velge?

Et førsteordensfilter har en flankesteilhet på 6 dB per oktav. Begge andreordensfiltrene har 12 dB per oktav. Disse verdiene gjelder langt inne i sperrebåndet. Ved delefrekvensen ligger nivået i hver gren omtrent 3 dB under nivået i passbåndet for både førsteordensfilteret og Butterworth-filteret av andre orden. For Linkwitz–Riley-filteret av andre orden er forskjellen omtrent 6 dB per gren.

Ta for eksempel et Butterworth-filter av andre orden ved 2 500 Hz med et basselement på 8 Ω og et diskantelement på 6 Ω. For bassen trenger du **0,7203 mH i serie og 5,627 µF i parallell**. For diskanten bruker du **7,503 µF i serie og 0,5402 mH i parallell**.

## Formler og praktiske begrensninger

Med vinkelfrekvens `ω = 2πf` og lastmotstand `R` i hver gren bruker du for første orden `L = R/ω` for bassen og `C = 1/(ωR)` for diskanten. For andre orden bruker du `L = R/(ωQ)` og `C = Q/(ωR)` i begge grener. Sett `Q = 1/√2` for Butterworth og `Q = 0.5` for Linkwitz–Riley. Formlene gir verdier i henry og farad.

For ideelle filtre av andre orden er faseforskjellen mellom utgangene 180° ved delefrekvensen. Med et Linkwitz–Riley-filter av andre orden og tidsjusterte elementer er det vanlig å snu polariteten på ett element. Riktig polaritet avhenger av elementenes respons og plassering. Sjekk anbefalt minste delefrekvens og flankesteilhet for diskanten, komponentenes tålegrenser og belastningen på forsterkeren. Mål den ferdige høyttaleren fordi impedans, følsomhet og spolemotstand påvirker resultatet.

Bruk [reaktanskalkulatoren](../reactance-calculator/) for å sjekke en komponent ved en gitt frekvens og [SPL-kalkulatoren for høyttalere](../speaker-spl-calculator/) for å anslå lydtrykknivået på lytteplassen.

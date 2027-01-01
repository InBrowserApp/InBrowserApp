## Slik beregner du et L-ledd for et diskantelement

Hvis diskantelementet er 3 dB mer følsomt enn basselementet under samme måleforhold, kan du starte med 3 dB demping. Oppgi impedansen til høyttalerelementet og angi ønsket demping som et positivt tall. Kalkulatoren finner to motstander som gjør at inngangsimpedansen blir lik elementets impedans i en rent resistiv modell.

Koble L-leddet etter høypassdelen av [delefilteret](../speaker-crossover-calculator/). De to sirklene til venstre er inngangsklemmene. Koble R1 i serie med elementet og R2 direkte mellom elementets to terminaler. I skjemaet er elementet merket Z. L-leddet erstatter ikke høypassfilteret.

## Eksempel med et element på 8 Ω

For 6 dB demping trenger du omtrent 3,99 Ω i serie og 8,04 Ω i parallell. Med 10 W inn på L-leddet omdannes omtrent 4,99 W til varme i R1 og 2,50 W i R2. Elementet får omtrent 2,51 W.

Velg «Sjekk motstander» og skriv inn de faktiske verdiene for å teste komponenter du allerede har. Med R1 på 4 Ω og R2 på 8 Ω får det samme elementet halve inngangsspenningen. Dempingen er omtrent 6,02 dB og inngangsimpedansen er 8 Ω.

## Formler og effektgrenser

Med demping A i desibel og elementimpedans Z er spenningsforholdet `k = 10^(−A/20)`. De ideelle motstandsverdiene er `R1 = Z(1 − k)` og `R2 = Zk/(1 − k)`. Ved andre verdier utgjør parallellkoblingen av R2 og Z den nedre grenen i en [spenningsdeler](../voltage-divider-calculator/). Legg R1 til den samlede motstanden i denne grenen for å finne inngangsimpedansen.

I praksis varierer elementets impedans med frekvensen. Kontroller belastningen på delefilteret og forsterkeren, mål frekvensresponsen og ta hensyn til komponenttoleransene. Bruk effektmotstander med tilstrekkelig kjøling og en merkeeffekt som er høyere enn det beregnede effekttapet. Følg produsentens anvisninger for reduksjon av tillatt belastning ved høyere temperaturer.

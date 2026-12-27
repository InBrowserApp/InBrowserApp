## Hvor mye effekt reflekterer VSWR på 2:1?

Velg VSWR og oppgi 2. Omtrent 11,11 % av innkommende effekt reflekteres. Av 100 W som når antenneporten, går omtrent 11,11 W tilbake og 88,89 W tas opp. Mistilpasningstapet er omtrent 0,512 dB. Noe opptatt effekt kan bli til varme, så denne målingen alene viser ikke utstrålt effekt.

## Returtap og S11 har motsatt fortegn

En nettverksanalysator som viser S11 som logaritmisk størrelse viser −20 dB der et datablad kan oppgi 20 dB returtap. Velg målingen du har og behold fortegnet. Begge gir refleksjonskoeffisientens størrelse 0,1, VSWR på omtrent 1,22:1 og bare 1 % reflektert effekt. Høyere returtap betyr mindre refleksjon.

## Konvertering mellom RF-målinger

For en passiv port med reell referanseimpedans er `r = |Γ|` den reflekterte spenningsamplituden delt på innkommende amplitude. Andelen reflektert effekt er `r²`. Spenningsstående bølgeforhold er `(1 + r) / (1 − r)`. Returtap er `−20 log₁₀(r)` dB og mistilpasningstap er `−10 log₁₀(1 − r²)` dB.

Perfekt tilpasning gir 1:1 VSWR og uendelig returtap. Ved total refleksjon er VSWR uendelig og returtapet null. Bruk 0 % eller 100 % reflektert effekt for å sjekke grensene. Sammenlign målinger ved samme frekvens og referanseplan. En tapsrik mateledning kan skjule dårlig antennetilpasning. Ved [justering av en dipol](/no/tools/dipole-antenna-length-calculator/) beviser ikke lav VSWR alene resonans eller fortegnet til [reaktansen](/no/tools/reactance-calculator/).

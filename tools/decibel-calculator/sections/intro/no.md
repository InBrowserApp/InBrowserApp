## Legg sammen desibel

To uavhengige vifter som hver gir 60 dB ved skrivebordet, gir sammen omtrent **63,01 dB**. Ti slike vifter gir 70 dB. Desibel bruker en logaritmisk skala, så en dobling av lydenergien gir omtrent 3 dB ekstra. Det betyr ikke at lyden oppleves dobbelt så høy.

Skriv inn nivået fra hver kilde alene på samme lytteposisjon. Legg til rader for flere kilder. Kalkulatoren omregner hvert nivå til et lineært forhold, summerer forholdene og regner tilbake til desibel.

`L = 10 log₁₀(Σ 10^(Lᵢ/10))`

En svakere kilde kan gjøre liten forskjell. 70 dB og 60 dB gir sammen omtrent 70,41 dB, bare 0,41 dB over den høyeste kilden.

## Trekk fra bakgrunnsstøy

Mål totalen mens utstyret er på, slå det av og mål bakgrunnen uten å flytte måleren. Ved 65 dB totalt og 60 dB bakgrunn er forskjellen 5 dB, men utstyret alene bidrar med omtrent **63,35 dB**.

`L_source = 10 log₁₀(10^(L_total/10) − 10^(L_background/10))`

Totalen må overstige bakgrunnen. En forskjell under 3 dB gjør anslaget følsomt for målefeil. Prøv igjen når rommet er stillere.

## Hvilke målinger kan kombineres?

Bruk uavhengige, samtidige kilder med samme referanse, frekvensvekting og midlingstid. Bruk for eksempel dB(A) for alle målingene og tolk resultatet i dB(A). Ikke bland A-vektede og C-vektede målinger.

Faselåste signaler kan forsterke eller kansellere hverandre. Målinger over påfølgende perioder krever tidsmidling for eksponeringsberegninger. For rommålinger, se [etterklangstidskalkulatoren](/no/tools/reverberation-time-calculator/) og [rommoduskalkulatoren](/no/tools/room-mode-calculator/).

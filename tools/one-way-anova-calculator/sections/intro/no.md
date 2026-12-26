## Sammenlign flere gruppegjennomsnitt

En enveis variansanalyse (ANOVA) sammenligner en numerisk variabel mellom uavhengige grupper definert av én faktor. Sammenlign for eksempel eksamensresultater fra tre klasser med ulike undervisningsmetoder. Lim inn én gruppe per kolonne uten overskriftsrad. Hver gruppe trenger minst to verdier. Gruppestørrelsene kan være ulike. Tomme regnearkceller hoppes over i sin egen kolonne.

## Les ANOVA-tabellen

I eksempelet er gruppene `1, 2, 3`, `3, 4, 5` og `5, 6, 7`. Gjennomsnittene er 2, 4 og 6. Nullhypotesen er at alle populasjonsgjennomsnittene er like.

Kvadratsummen (SS) mellom gruppene er 24 og innenfor gruppene 6. Del hver av dem på sine frihetsgrader (df) for å få gjennomsnittlig kvadratsum (MS). Med tre grupper og ni observasjoner er frihetsgradene 2 og 6. Forholdet mellom de to gjennomsnittlige kvadratsummene gir **F(2, 6) = 12** og en **høyresidig p-verdi på 0,008**.

Eta-kvadrat (η²) er SS mellom gruppene delt på total SS. Her er 24 / 30 = 0,8, slik at gruppetilhørighet står for 80 % av den observerte variasjonen. Dette alene fastslår ikke årsakssammenheng.

## Når er testen egnet?

Den klassiske F-testen forutsetter uavhengige observasjoner, omtrent normalfordelte residualer og like populasjonsvarianser. Sammenlign utvalgsstandardavvikene og se etter ekstremverdier, særlig når gruppestørrelsene er ulike. For to uavhengige grupper med ulike varianser, bruk [Welchs t-test for to utvalg](../two-sample-t-test-calculator/). For målinger før og etter på de samme personene, bruk [paret t-test](../paired-t-test-calculator/).

En liten p-verdi tyder på at minst ett gjennomsnitt er forskjellig. Den viser ikke hvilke grupper som er forskjellige. Bruk en metode for multiple sammenligninger, som Tukeys test, for å undersøke enkeltpar.

## Når du bør bruke en paret t-test

Bruk en paret t-test til å sammenligne to resultater fra samme elev, avlesninger fra to instrumenter på de samme objektene eller målinger fra bevisst sammensatte par. Hver linje må tilhøre samme par. Hvis kolonnene sorteres hver for seg, ødelegges denne sammenhengen. For uavhengige grupper kan du bruke [t-testen for to uavhengige utvalg](../two-sample-t-test-calculator/).

Lim inn to numeriske kolonner uten overskrift. Hver linje inneholder først førverdien og deretter etterverdien. Hvis en måling mangler, kontroller kildedataene. Flytt aldri de gjenværende verdiene opp for å fylle et hull. Testen bruker bare fullstendige par.

## Eksempel med resultater før og etter

I eksemplet endres det første resultatet fra 68 til 72, en differanse på +4. De åtte differansene er 4, 2, −1, 5, 3, 1, 2 og 0. Den gjennomsnittlige økningen er 2 poeng, med et 95 % konfidensintervall på omtrent 0,33 til 3,67 poeng.

Testen gir `t = 2,828` med 7 frihetsgrader og en tosidig p-verdi på omtrent 0,0255. Bytter du om kolonnene, endres fortegnene til gjennomsnittlig differanse og t-verdien. Intervallet blir omtrent −3,67 til −0,33, mens p-verdien er uendret.

## Formel og tolkning

For hver linje trekker du den første målingen fra den andre. La `n` være antall par, `d` gjennomsnittet av differansene og `s` utvalgsstandardavviket deres. Standardfeilen er `s / √n`. Del gjennomsnittlig differanse på denne standardfeilen for å få `t`. Intervallet på 95 % strekker seg på hver side av gjennomsnittet én kritisk t-verdi ganger standardfeilen, med `n − 1` frihetsgrader.

Testen forutsetter uavhengige par. Ved små utvalg bør du kontrollere at **differansene** er tilnærmet normalfordelte uten sterke uteliggere. Hvis alle differansene er identiske, er standardfeilen null og testen kan ikke beregnes.

Under disse forutsetningene og med en gjennomsnittlig differanse på null i populasjonen er p-verdien sannsynligheten for en t-verdi som er minst like langt fra null i én av retningene. Bruk den estimerte endringen og dens [konfidensintervall](../confidence-interval-calculator/) til å vurdere effektens størrelse og usikkerhet. En liten p-verdi alene kan ikke fastslå årsakssammenheng.

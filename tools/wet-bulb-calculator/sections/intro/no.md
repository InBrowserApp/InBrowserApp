## Hvor mye kan fordamping kjøle luften?

Den vanlige lufttemperaturen er **tørrtemperaturen**. Når vann fordamper i umettet luft, tar det opp varme. Den termodynamiske våttemperaturen anslår hvor kjølingen stopper hvis luften blir mettet uten varmeutveksling med omgivelsene.

Ved **30 °C, 50 % relativ luftfuktighet og 1013,25 hPa** er våttemperaturen omtrent **22,0 °C (71,6 °F)**. Forskjellen på 8,0 °C kalles våttemperaturdifferansen og angir en ideell grense for direkte fordampningskjøling. Virkelige kjølere gir vanligvis mindre nedkjøling. Ved 100 % relativ luftfuktighet er temperaturene like.

## Hvilket trykk skal jeg skrive inn?

Bruk stasjonstrykket på målestedet. Værmeldinger viser ofte trykk korrigert til havnivå, som kan være for høyt på steder over havet. Én millibar er én hektopascal (hPa). Gang kilopascal med 10 for å få hPa. Ved samme 30 °C og 50 % luftfuktighet gir 850 hPa et anslag på omtrent 21,6 °C.

## Slik fungerer beregningen

Kalkulatoren bruker ASHRAEs psykrometriske ligninger. Relativ luftfuktighet som brøk multiplisert med metningsdamptrykket gir damptrykket `e`. Når totaltrykket `P` har samme enhet, er fuktinnholdet `W = 0.621945 × e / (P − e)` i kilogram vanndamp per kilogram tørr luft. Resultatet vises i gram per kilogram.

For temperaturen `T` i °C er entalpien til fuktig luft `1.006T + W(2501 + 1.86T)` i kJ per kilogram tørr luft. Løseren snevrer inn temperaturintervallet til energibalansen ved metning samsvarer med det oppgitte fuktinnholdet. Under frysepunktet brukes is på den våte overflaten. En veke med flytende vann kan gi en annen måling nær frysepunktet. Hvis både is og vann gir en løsning nær frysepunktet, bruker kalkulatoren resultatet for flytende vann.

## Våttemperatur, duggpunkt og varmebelastning

[Duggpunktet](/no/tools/dew-point-calculator/) er temperaturen der luft som kjøles uten tilført fuktighet, blir mettet. [Varmeindeksen](/no/tools/heat-index-calculator/) anslår hvordan fuktig varme føles i skyggen. Vurdering av varmebelastning med WBGT krever flere målinger, blant annet varmestråling. Denne beregningen kan ikke fastslå trygg eksponeringstid.

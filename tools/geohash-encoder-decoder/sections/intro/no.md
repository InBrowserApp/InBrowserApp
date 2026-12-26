## Konverter koordinater til en Geohash

Skriv inn breddegrad først og lengdegrad deretter, i desimalgrader. For eksempel gir `42.6, -5.6` koden `ezs42` med fem tegn. Hvis du bruker desimalkomma, skriver du `42,6; -5,6`. For koordinater i grader, minutter og sekunder bruker du først [omregneren for breddegrad og lengdegrad](/no/tools/dms-coordinate-converter/).

For å dekode en Geohash limer du inn koden og kopierer sentrum eller et av hjørnene. Koordinatparene er alltid i rekkefølgen **breddegrad, lengdegrad**. GeoJSON bruker motsatt rekkefølge. Alle konverteringer skjer i nettleseren uten at koordinater sendes til en karttjeneste.

## Hvorfor er det dekodede punktet annerledes?

En Geohash identifiserer en rektangulær rutenettcelle. Dekoding av `ezs42` gir sentrum `42.60498046875, -5.60302734375`. Alle punkter i cellen har samme kode, så det opprinnelige punktet kan ikke gjenfinnes fra koden alene. Det sørvestre og nordøstre hjørnet beskriver den omsluttende rektangelen.

## Hvordan påvirker lengden presisjonen?

Geohash deler vekselvis lengdegrad og breddegrad, og begynner med lengdegraden. Hvert tegn koder fem valg og deler den forrige cellen i 32 mindre celler. En kortere kode gir en større overordnet celle. Den viste størrelsen anslår bredden ved sentrums breddegrad og høyden langs en meridian med en kuleformet jordmodell. Cellene blir smalere mot polene.

Punkter nær hverandre kan ligge på hver sin side av en rutenettgrense og ha svært ulike prefikser. For å måle avstand bruker du [GPS-avstandskalkulatoren](/no/tools/latitude-longitude-distance-calculator/) med de opprinnelige koordinatene.

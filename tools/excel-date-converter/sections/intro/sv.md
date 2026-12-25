## Varför blev mitt Excel-datum ett tal?

Excel lagrar datum som antal dagar. Vid CSV-export eller när en cell formateras som tal kan värdet bli synligt. Klistra in en kolumn här för att omvandla varje tal till ett datum och varje datum till ett serienummer. Kopiera resultaten tillbaka till kalkylbladet. Tomma rader behålls så att kolumnen förblir rätt justerad, och dina data stannar i webbläsaren.

I **1900**-systemet motsvarar `40729` datumet `2011-07-05`. Decimaldelen anger tiden: `40729,5` motsvarar `2011-07-05 12:00:00`. Omvänt ger `2011-07-05 06:00` värdet `40729,25`. Tider avrundas till närmaste sekund utan justering för tidszon.

## Vilket datumsystem ska jag välja?

De flesta arbetsböcker använder **1900**, där `1` är `1900-01-01`. Vissa äldre Mac-arbetsböcker använder **1904**, där `0` är `1904-01-01`. Serienumren för samma datum skiljer sig med **1 462 dagar**. Till exempel är `2011-07-05` lika med `39267` i 1904-systemet. Om datumen skiljer sig med ungefär fyra år, kontrollera arbetsbokens inställning innan du ändrar dina data.

För kompatibilitet med tidiga kalkylprogram räknar Excel med en påhittad skottdag år 1900. Serienummer `59` är den 28 februari och `61` är den 1 mars. Omvandlaren markerar dag `60` i stället för att visa ett felaktigt datum.

## Hur klistrar jag in datumen i Excel igen?

Använd ordningen år-månad-dag för att undvika tvetydighet. Ange tal utan tusentalsavgränsare; både punkt och komma godtas som decimaltecken. Formatera målcellerna som **Datum** eller **Tid** för att visa serienummer som datum eller tider. För att behålla de omvandlade datumsträngarna exakt som de visas, formatera målcellerna som **Text** före inklistring.

För sekunder sedan 1970 använder du [omvandlaren för Unix-tidsstämplar](/tools/unix-timestamp-converter/). Öppna arbetsboken i [Excel-visaren](/tools/xlsx-viewer/) för att granska cellernas ursprungliga formatering.

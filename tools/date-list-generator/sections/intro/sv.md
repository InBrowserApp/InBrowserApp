## Lista alla datum mellan två datum

Välj start- och slutdatum. Behåll **Dagar** med intervallet **1** för varje kalenderdag, eller välj **Veckor** och ange **2** för ett schema varannan vecka från det första datumet. Slutdatumet visas bara om det passar schemat. Välj motsvarande dagar för att lista endast vardagar eller helger.

Exempelvis ger **Måndag till fredag** 1, 4 och 5 maj från fredag `2026-05-01` till tisdag `2026-05-05`. Helgdagar ingår. Använd [arbetsdagsräknaren](../business-days-calculator/) för att räkna arbetsdagar utan vissa helgdagar.

## Vad händer den 29:e, 30:e eller 31:a?

Månatliga datum följer den ursprungliga dagen i månaden. En lista från `2024-01-31` fortsätter med `2024-02-29`, `2024-03-31` och `2024-04-30`. Börjar du den 30 april följer den 30 maj, även om den 30 april är månadens sista dag. Prova [RRULE-testaren](../rrule-tester/) för mer komplexa kalenderregler.

## Klistra in datum i Excel eller Google Sheets

Standardformatet `YYYY-MM-DD` håller år, månader och dagar i ordning vid sortering som text. Ett datum som `03/04/2026` kan betyda 4 mars eller 3 april beroende på regionala inställningar. Formatera målkolumnen som text innan du klistrar in för att behålla den exakta visningen.

Lägg till veckodagskolumnen för att placera dagens namn efter en tabulator. Kopiera listan eller ladda ner en UTF-8-textfil med en rad per datum. Listor kan innehålla upp till 10 000 datum. Datumen följer gregorianska skottår och förskjuts inte av sommartid.

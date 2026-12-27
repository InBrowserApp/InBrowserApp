## List opp alle datoer mellom to datoer

Velg start- og sluttdato. Behold **Dager** med intervallet **1** for hver kalenderdag, eller velg **Uker** og skriv inn **2** for en tidsplan annenhver uke fra den første datoen. Sluttdatoen vises bare hvis den passer med tidsplanen. Velg de aktuelle dagene for å liste bare hverdager eller helger.

For eksempel gir **Mandag til fredag** 1., 4. og 5. mai fra fredag `2026-05-01` til tirsdag `2026-05-05`. Helligdager er inkludert. Bruk [arbeidsdagskalkulatoren](../business-days-calculator/) for å telle arbeidsdager uten bestemte helligdager.

## Hva skjer den 29., 30. eller 31.?

Månedlige datoer følger den opprinnelige dagen i måneden. En liste fra `2024-01-31` fortsetter med `2024-02-29`, `2024-03-31` og `2024-04-30`. Starter du 30. april, følger 30. mai, selv om 30. april er siste dag i måneden. Prøv [RRULE-testeren](../rrule-tester/) for mer komplekse kalenderregler.

## Lim inn datoer i Excel eller Google Sheets

Standardformatet `YYYY-MM-DD` beholder rekkefølgen på år, måneder og dager ved sortering som tekst. En dato som `03/04/2026` kan bety 4. mars eller 3. april avhengig av regionale innstillinger. Formater målkolonnen som tekst før du limer inn, for å bevare den nøyaktige visningen.

Legg til ukedagskolonnen for å plassere dagsnavnet etter en tabulator. Kopier listen eller last ned en UTF-8-tekstfil med én rad per dato. Lister kan inneholde opptil 10 000 datoer. Datoene følger gregorianske skuddår og forskyves ikke ved sommertid.

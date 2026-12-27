## Alle datums tussen twee datums opsommen

Kies de begin- en einddatum. Laat **Dagen** met interval **1** staan voor elke kalenderdag, of kies **Weken** en vul **2** in voor een schema om de twee weken vanaf de eerste datum. De einddatum verschijnt alleen als deze in het schema past. Selecteer de bijbehorende dagen om alleen werkdagen of weekenden op te sommen.

Bijvoorbeeld: van vrijdag `2026-05-01` tot en met dinsdag `2026-05-05` geeft **Maandag t/m vrijdag** 1, 4 en 5 mei. Feestdagen zijn inbegrepen. Gebruik de [werkdagencalculator](../business-days-calculator/) om werkdagen te tellen met uitsluiting van specifieke feestdagen.

## Wat gebeurt er op de 29e, 30e of 31e?

Maandelijkse datums volgen de oorspronkelijke dag van de maand. Een lijst vanaf `2024-01-31` gaat verder met `2024-02-29`, `2024-03-31` en `2024-04-30`. Na 30 april volgt 30 mei, ook al is 30 april de laatste dag van die maand. Probeer de [RRULE-tester](../rrule-tester/) voor complexere kalenderregels.

## Datums plakken in Excel of Google Sheets

De standaardnotatie `YYYY-MM-DD` houdt jaren, maanden en dagen op volgorde bij sorteren als tekst. Een datum als `03/04/2026` kan afhankelijk van de regio-instellingen 4 maart of 3 april betekenen. Maak de doelkolom vóór het plakken op als tekst om de exacte weergave te behouden.

Voeg de weekdagkolom toe om de dagnaam na een tab te plaatsen. Kopieer de lijst of download een UTF-8-tekstbestand met één rij per datum. Lijsten kunnen maximaal 10.000 datums bevatten. De datums volgen de Gregoriaanse schrikkeljaren en verschuiven niet door de zomertijd.

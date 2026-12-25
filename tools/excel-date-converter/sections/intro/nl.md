## Waarom is mijn Excel-datum een getal geworden?

Excel slaat datums op als een aantal dagen. Bij een CSV-export of in een cel met getalnotatie kan die waarde zichtbaar worden. Plak hier een kolom om elk getal naar een datum en elke datum naar een serienummer om te rekenen. Kopieer de resultaten terug naar je werkblad. Lege rijen blijven staan zodat de kolom uitgelijnd blijft, en je gegevens blijven in je browser.

In het **1900**-systeem betekent `40729` de datum `2011-07-05`. Het decimale deel geeft de tijd aan: `40729,5` betekent `2011-07-05 12:00:00`. Andersom geeft `2011-07-05 06:00` de waarde `40729,25`. Tijden worden afgerond op de dichtstbijzijnde seconde, zonder tijdzonecorrectie.

## Welk datumsysteem moet ik kiezen?

De meeste werkmappen gebruiken **1900**, waarbij `1` staat voor `1900-01-01`. Sommige oudere Mac-werkmappen gebruiken **1904**, waarbij `0` staat voor `1904-01-01`. Voor dezelfde datum verschillen de serienummers **1.462 dagen**. Zo is `2011-07-05` in het 1904-systeem gelijk aan `39267`. Als datums ongeveer vier jaar afwijken, controleer dan de instelling van de werkmap voordat je gegevens wijzigt.

Voor compatibiliteit met oudere spreadsheetsoftware telt Excel een fictieve schrikkeldag in 1900. Serienummer `59` is 28 februari en `61` is 1 maart. Deze converter meldt dag `60` in plaats van een onjuiste datum te geven.

## Hoe plak ik datums terug in Excel?

Gebruik de volgorde jaar-maand-dag om verwarring te voorkomen. Voer getallen zonder duizendtalscheiding in; zowel punt als komma wordt als decimaalteken geaccepteerd. Geef de doelcellen de opmaak **Datum** of **Tijd** om serienummers als datums of tijden weer te geven. Wil je de omgerekende datumtekst precies behouden, geef de doelcellen dan vóór het plakken de opmaak **Tekst**.

Gebruik voor seconden sinds 1970 de [Unix-tijdstempelconverter](/tools/unix-timestamp-converter/). Open de werkmap in de [Excel-viewer](/tools/xlsx-viewer/) om de oorspronkelijke celopmaak te bekijken.

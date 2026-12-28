## Hvor mange stegpulser flytter en akse 1 mm?

Bruk motorens antall helsteg, driverens mikrosteginnstilling og avstanden vognen beveger seg per motoromdreining. Del antall pulser per omdreining på denne avstanden for å få **steg per millimeter**.

En motor på 1,8° tar `360 / 1.8 = 200` helsteg per omdreining. Med 1/16 mikrosteg sender styreenheten `200 × 16 = 3200` pulser per omdreining. Bruk inndelingen som er konfigurert for driverens steginngang. Intern interpolering til høyere oppløsning endrer ikke dette antallet.

## Tannremmer og ledespindler

For en remdrevet akse multipliserer du avstanden mellom tennene med antall tenner på **drivhjulet**. Med 2 mm deling og 20 tenner flytter én omdreining remmen 40 mm. Innstillingen er `3200 / 40 = 80` steg/mm. Én puls tilsvarer en nominell bevegelse på 0,0125 mm eller 12,5 µm.

For en spindeldrevet akse skriver du inn **stigningen per omdreining** direkte hvis spesifikasjonen angir bevegelsen per omdreining. Ellers multipliserer du gjengestigningen med antall gjengeinnganger. Gjengestigningen er den aksiale avstanden mellom tilstøtende gjenger. Tell de uavhengige gjengeinngangene på enden av spindelen. En gjengestigning på 2 mm med fire innganger gir `2 × 4 = 8 mm` per omdreining og `3200 / 8 = 400` steg/mm. Bruk av 2 mm som stigning per omdreining ville gitt en fire ganger for høy innstilling.

## Hvilken verdi skal inn i styreenheten?

Marlin og GRBL bruker steg per millimeter for lineære akser. Klipper bruker `rotation_distance` i millimeter og konfigurerer motorsteg og mikrosteg separat. I eksemplene over er avstanden 40 for remmen og 8 for spindelen. Endring av mikrosteg endrer antall pulser, men ikke den mekaniske bevegelsen per omdreining.

Beregningene forutsetter et direkte koblet remhjul eller en direkte koblet spindel og samme bevegelse for vognen som for remmen eller mutteren. Girreduksjoner og systemer med bevegelige remhjul krever de faktiske utvekslingsforholdene. Slark, bøyning og motorbelastning kan begrense posisjoneringsnøyaktigheten. Kontroller oppsettet med en kort og langsom bevegelse der aksen har plass. Bruk [kalkulatoren for ekstruderkalibrering](/no/tools/extruder-calibration-calculator/) for målt filamentmating.

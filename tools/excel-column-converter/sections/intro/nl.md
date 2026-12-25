## Excel-kolomletters en -nummers omzetten

Voer een kolomaanduiding zoals `AA`, een nummer zoals `27` of een celverwijzing zoals `$AA$12` in. Alle drie verwijzen naar dezelfde kolom. Plak meerdere items om ze op volgorde om te zetten. Kopieer het gewenste resultaat om één waarde per rij in een spreadsheet te plakken.

Zo geeft `Z AA 52 $BC$7` de letters **Z, AA, AZ, BC** en de kolomnummers **26, 27, 52, 55**. De omzetter behoudt duplicaten en negeert de rij bij het berekenen van de kolom. Gebruik afzonderlijke verwijzingen zonder bladnamen of bereiken.

## Waarom komt AA na Z?

Excel kent aan A tot en met Z de waarden 1 tot en met 26 toe. Elke positie naar links is 26 keer zoveel waard. Bijvoorbeeld: `BC = 2 × 26 + 3 = 55`. Trek bij het terugrekenen van een nummer eerst één af voordat je de rest modulo 26 berekent. Zo staat een rest van nul voor A.

Moderne Excel-werkbladen lopen van **A tot en met XFD** (1 tot en met 16384) en hebben maximaal 1048576 rijen. In Excel geeft `=KOLOM(BC7)` de waarde 55 terug.

## Kolomnummers en indices vanaf nul

Excel telt de eerste kolom als 1. Veel programmeertalen tellen het eerste element van een array als 0. Daarom komt BC overeen met index 54 in een rij die bij A begint. Begint een selectie later, trek dan het eerste kolomnummer van die selectie af.

Gebruik de [Excel-viewer](/tools/xlsx-viewer/) om een werkmap te bekijken of de [CSV-editor](/tools/csv-editor/) om de volgorde van velden in een gegevensbestand te controleren.

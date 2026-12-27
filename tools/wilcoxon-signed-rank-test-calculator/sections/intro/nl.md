## Wanneer gebruikt u de Wilcoxon-rangtekentoets?

Vergelijk twee metingen bij dezelfde personen of objecten, zoals scores vóór en na een training. Plak twee kolommen zonder kopteksten en houd elk paar op dezelfde regel. Als u slechts één kolom sorteert, gaat de koppeling verloren. Gebruik voor afzonderlijke groepen de [Mann-Whitney-U-toets](../mann-whitney-u-test-calculator/), ook de Wilcoxon-rangsommatoets genoemd.

De toets gebruikt de tekens en relatieve grootte van de veranderingen. Hij veronderstelt onafhankelijke paren en een symmetrische verdeling van de verschillen. Onder de nulhypothese is die verdeling rond nul gecentreerd. Gebruik voor een schatting van de **gemiddelde verandering** en het betrouwbaarheidsinterval de [gepaarde t-toets](../paired-t-test-calculator/).

## De rangsommen lezen

In het voorbeeld levert de tweede score min de eerste 4, 2, −1, 5, 3, 1, 2 en 0 op. Laat de nul weg en rangschik de zeven absolute verschillen van klein naar groot. De twee veranderingen met grootte 1 delen de rangen 1 en 2 en krijgen elk rang 1,5.

De negatieve verandering draagt 1,5 bij aan W−. De rangsom van de positieve verschillen is W+ = 26,5. De kleinste som is W = 1,5 en de exacte tweezijdige p-waarde is 0,046875. Bij het omwisselen van de kolommen wisselen W+ en W−; W en de p-waarde blijven gelijk.

## Waarom p-waarden per rekenmachine kunnen verschillen

Bij maximaal 50 verschillen ongelijk aan nul telt deze rekenmachine alle onder de nulhypothese even waarschijnlijke tekentoekenningen, met behoud van gelijke rangen. In het voorbeeld geven 6 van de 128 toekenningen een kleinste rangsom van hoogstens 1,5. Bij zeer weinig paren kunnen zelfs veranderingen in dezelfde richting een grote p-waarde opleveren.

Voor grotere steekproeven gebruikt de rekenmachine een normale benadering met een voor gelijke rangen aangepaste variantie en een continuïteitscorrectie van 0,5 naar het gemiddelde toe. Andere software kan nullen bij het rangschikken behouden of de correctie weglaten. Een kleine p-waarde wijst op bewijs tegen de nulhypothese. Ze meet niet de grootte of het praktische belang van de verandering.

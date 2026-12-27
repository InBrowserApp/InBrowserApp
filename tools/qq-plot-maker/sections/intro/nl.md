## Hoe lees ik een normale Q-Q-plot?

Plak een kolom met meetwaarden of residuen van een model in steekproef A. Op de verticale as staan de gesorteerde waarnemingen en op de horizontale as de bijbehorende kwantielen van de standaardnormale verdeling. Als de punten ongeveer op een rechte lijn liggen, past de vorm van de verdeling globaal bij een normale verdeling.

In het voorbeeld hoort de mediaan 6 bij het theoretische kwantiel 0. De grootste waarneming, 15, ligt boven de referentielijn. Deze waarde is hoger dan je op grond van de spreiding in het midden zou verwachten. Controleer de oorspronkelijke gegevens en kijk of de naburige punten een patroon vertonen voordat je een waarneming als afwijkend beschouwt. Een Q-Q-plot alleen bewijst geen normaliteit.

## Hoe worden de normale kwantielen en de referentielijn berekend?

Bij rangnummer i in een reeks van n gesorteerde waarden hoort de kans `(i − a) / (n + 1 − 2a)`. Net als bij de functie `ppoints` in R is a gelijk aan 3/8 bij maximaal 10 waarnemingen en aan 1/2 bij grotere steekproeven. De inverse verdelingsfunctie van de standaardnormale verdeling zet elke kans om in een horizontale coördinaat. Andere rekenmethoden kunnen de punten in de staarten iets verschuiven.

De lijn loopt door de punten die het eerste en derde theoretische kwartiel koppelen aan de overeenkomstige steekproefkwartielen. In het voorbeeld zijn de steekproefkwartielen 4 en 8. De berekening gebruikt lineaire interpolatie tussen opeenvolgende rangnummers. Herhaalde waarden blijven meetellen en kunnen horizontale treden vormen. Bij gelijke kwartielen wordt de lijn weggelaten.

## Hoe vergelijk ik twee steekproeven van verschillende grootte?

Gebruik dezelfde eenheid voor beide steekproeven. A staat op de horizontale as en B op de verticale as. De lijsten worden afzonderlijk gesorteerd. Bij gelijke lengte vormen de twee kleinste waarden het eerste paar, de volgende twee het tweede paar, enzovoort. Anders bepaalt de kortste lijst het aantal paren. In de langste lijst wordt tussen opeenvolgende rangposities lineair geïnterpoleerd, van het minimum bij 0% tot het maximum bij 100%.

In het voorbeeld ligt het tweede van de zes paren bij 20%. A geeft 3,6 en B geeft 4. Het punt ligt boven `y = x` omdat B daar groter is. Een vrijwel evenwijdige verschuiving wijst op een mogelijk verschil in ligging. Een andere helling kan duiden op een verschil in spreiding. Het CSV-bestand bevat alle paren, ook als meerdere punten samenvallen.

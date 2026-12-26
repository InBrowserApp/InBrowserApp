## Zo bereken je een correlatiematrix

Kopieer kolommen uit een spreadsheet met de namen op de eerste rij. Elke rij is één waarneming, bijvoorbeeld de verkoopcijfers en het weer op dezelfde dag. Laat datums, ID’s en andere labels weg. Zet de optie voor de eerste rij uit om A, B, C enzovoort te gebruiken als er geen koppen zijn. Gebruik bij decimale komma’s tabs of puntkomma’s tussen kolommen.

Lees de cel waar twee variabelen elkaar kruisen. Over de zes dagen in het voorbeeld is de Pearson-correlatie van temperatuur met de verkoop van koude dranken ongeveer **0,951** en met die van warme dranken **−0,922**. De matrix is symmetrisch. De diagonaal vergelijkt elke kolom met zichzelf.

## Pearson of Spearman?

**Pearsons r** meet lineaire samenhang. Deel de som van de paarsgewijze producten van de afwijkingen van de gemiddelden door de wortel uit het product van beide kwadratensommen van de afwijkingen. Eén uitschieter kan grote invloed hebben. Bekijk het spreidingsdiagram van een paar in de [calculator voor lineaire regressie](../linear-regression-calculator/).

**Spearmans ρ** meet hoe consequent de ene variabele stijgt of daalt als de andere stijgt. De formule van Pearson wordt toegepast op rangnummers. Gelijke waarden krijgen hun gemiddelde rang. Bij vergelijking met de verkoop van koude dranken krijgen beide dagen van 22 graden rang 4,5.

## Wat betekenen de kleuren en steekproefgroottes?

Dicht bij +1 is de samenhang sterk positief en dicht bij −1 sterk negatief. Een nul kan een kromlijnig verband verbergen. Correlatie alleen bewijst geen oorzakelijk verband.

Elke cel gebruikt alleen rijen met beide waarden. De rangnummers worden voor die rijen opnieuw berekend. Door het ontbrekende bezoekersaantal blijven er voor die paren vijf waarnemingen over. Bij twee waarnemingen waarbij beide variabelen verschillen is de coëfficiënt altijd +1 of −1. Controleer daarom **n**. Bij een constante kolom is de correlatie ongedefinieerd.

Kopieer de coëfficiënten naar een spreadsheet of download de CSV. Kolomnamen worden meegenomen en ongedefinieerde waarden blijven leeg. Om de spreiding te vergelijken kun je een [boxplot maken](../box-plot-maker/).

## Hoe lees ik een Bland–Altman-plot?

Meet dezelfde grootheid met twee methoden in dezelfde eenheid. Plak één meetpaar per regel, met de waarde van methode A vooraan. De paren moeten onderling onafhankelijk zijn. De horizontale as toont het gemiddelde van elk paar en de verticale as het verschil met behoud van het teken. Een positieve uitkomst van `A − B` betekent dat A een hogere waarde geeft.

Het eerste paar in het voorbeeld bestaat uit 21 en 20. Het punt ligt bij een gemiddelde van 20,5 en een verschil van 1. Kies je `B − A`, dan wordt het verschil −1 en blijft het gemiddelde gelijk. Het CSV-bestand behoudt de oorspronkelijke regelnummers zodat je de metingen bij elk punt kunt terugvinden.

## Hoe bereken ik de 95%-overeenstemmingsgrenzen?

De bias is het gemiddelde van de verschillen. Bereken de standaardafwijking (SD) van de verschillen in de steekproef met `n − 1` in de noemer van de variantie. Trek voor de ondergrens 1,96 keer de standaardafwijking van de bias af. Tel voor de bovengrens dezelfde hoeveelheid bij de bias op.

Bij de tien voorbeeldparen is de bias 1 en de standaardafwijking 2. De grenzen liggen bij −2,92 en 4,92. Het laatste paar ligt met een verschil van 6 boven de bovengrens. Controleer de oorspronkelijke meetwaarden en de manier waarop ze zijn gemeten voordat je besluit een paar uit te sluiten.

## Zijn de twee meetmethoden uitwisselbaar?

Zelfs bij een sterke correlatie kunnen de meetwaarden een vast verschil vertonen. Bepaal voordat je de grafiek bekijkt welke afwijkingen voor jouw toepassing aanvaardbaar zijn. Vergelijk beide grenzen met die tolerantie. Een kleine bias kan grote individuele verschillen verhullen.

Als de verschillen bij benadering normaal verdeeld zijn en hun gemiddelde en spreiding over het hele meetbereik stabiel blijven, geven de grenzen aan waar naar schatting 95% van de individuele verschillen zal liggen. Een betrouwbaarheidsinterval voor de bias geeft de onzekerheid van het geschatte gemiddelde weer. Kleine steekproeven kunnen onnauwkeurige schattingen opleveren. Onderzoek een stijgende of dalende trend of een uitwaaierende puntenwolk nader. Bij herhaalde metingen aan hetzelfde object moet de analyse rekening houden met de onderlinge afhankelijkheid.

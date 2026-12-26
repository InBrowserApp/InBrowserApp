## Hoe bereken ik de Gini-coëfficiënt uit een lijst?

Voer elke niet-negatieve waarneming één keer in, ook als de waarde nul is. Heb je in je spreadsheet al geteld hoe vaak elke waarde voorkomt? Kies dan ‘Waarden en frequenties’. De regel `10;2` staat voor twee waarnemingen van elk 10. Een frequentie van 0 voegt geen waarnemingen toe. Vul in de eerste kolom de waarde per waarneming in en niet de som van de groep.

De vijf waarden 0, 10, 10, 20 en 60 hebben samen een waarde van 100. Op de schaal van 0 tot 1 is de **Gini-coëfficiënt 0,52**. Op de schaal van 0 tot 100 is de Gini-index 52. Vermenigvuldig je alle waarden met dezelfde positieve factor, dan blijven beide uitkomsten gelijk.

## Hoe lees ik de Lorenzcurve en de aandelen per decielgroep?

De horizontale as toont het cumulatieve aandeel van de waarnemingen, gesorteerd van laag naar hoog. De verticale as geeft hun aandeel in het totaal. In het voorbeeld is de onderste 40% goed voor 10% van het totaal en de bovenste 20% voor 60%. Hoe verder de curve onder de diagonaal ligt, hoe sterker de concentratie.

Elke decielgroep omvat een tiende van de waarnemingen. Bij vijf waarnemingen ligt de grens van 50% midden in de derde waarneming. De onderste helft is daardoor goed voor **15%** van het totaal, inclusief de helft van de derde waarde. Het CSV-bestand begint bij de oorsprong en bevat de coördinaten van de curve voor elke unieke waarde.

## Waarom blijft de Gini-coëfficiënt onder 1 als één persoon alles bezit?

De calculator gebruikt de formule voor de hele populatie en trekt tweemaal de oppervlakte onder de Lorenzcurve af van 1. Bij n waarnemingen met gelijk gewicht is het maximum `(n − 1) / n`. Bij vijf waarnemingen geven vier nullen en één positieve waarde een uitkomst van 0,8. Er wordt geen correctie voor kleine steekproeven toegepast.

Gelijke positieve waarden geven 0. Bij uitsluitend nullen zijn de aandelen onbepaald. De berekening sluit negatieve waarden uit. Een constante bij alle waarden optellen om negatieve waarden weg te werken verandert de uitkomst. Gebruik bij inkomensvergelijkingen dezelfde periode, populatie en definitie van inkomen.

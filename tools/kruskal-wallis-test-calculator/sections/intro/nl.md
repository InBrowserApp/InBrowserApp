## Wanneer gebruik je de Kruskal–Wallis-toets?

Deze rangtoets vergelijkt onafhankelijke groepen op een geordende uitkomst, zoals klanttevredenheid in drie winkels of wachttijden in verschillende klinieken. De toets is geschikt voor ordinale beoordelingen en scheef verdeelde metingen. Elke waarneming moet onafhankelijk zijn. Overweeg de Friedman-toets bij herhaalde metingen bij dezelfde personen onder drie of meer omstandigheden.

Plak één groep per kolom uit een spreadsheet. Verwijder koppen en gebruik het decimaalteken van je taal. Groepen mogen verschillende groottes hebben. Laat ontbrekende cellen leeg met tabs, zodat latere waarden in de juiste kolom blijven. Spaties scheiden waarden, maar kunnen geen ontbrekende cel aangeven. De calculator vereist minstens twee waarnemingen per kolom en werkt in je browser.

## Voorbeeld met gelijke waarden

Laad het voorbeeld om drie groepen van vijf beoordelingen te vergelijken. De eerste groep bevat 1, 2, 2, 3 en 4. Van alle 15 samengevoegde waarden staan de twee tweeën op rang 2 en 3; beide krijgen daarom rang 2,5. De gemiddelde rangen van de drie groepen zijn 3,4, 8,1 en 12,5.

De voor gelijke waarden gecorrigeerde statistiek is H ≈ 10,5051 met 2 vrijheidsgraden. De benaderde p-waarde is 0,00523. Bij een significantieniveau van 5% is dit een aanwijzing tegen de nulhypothese dat alle groepen dezelfde verdeling hebben. Een hogere gemiddelde rang wijst op een neiging tot hogere waarden.

## H en de p-waarde interpreteren

H meet hoe ver de gemiddelde rang van elke groep afwijkt van de totale gemiddelde rang, gewogen naar groepsgrootte. De calculator corrigeert voor gelijke waarden en gebruikt de bovenstaart van een chi-kwadraatverdeling met één vrijheidsgraad minder dan het aantal groepen. Als alle waarden gelijk zijn, is er geen rangvariatie om te toetsen.

- De benadering kan onbetrouwbaar zijn bij minder dan vijf waarnemingen in een groep of veel gelijke waarden. Overweeg bij kleine steekproeven een permutatietoets.
- Een lage p-waarde laat niet zien welke paren verschillen. Overweeg voor vervolgvergelijkingen de toets van Dunn met een correctie voor meervoudig toetsen, zoals de methode van Holm.
- Een verschil in rangen kan verschillen in spreiding of vorm weerspiegelen. Interpreteer dit alleen als een verschuiving van medianen als de verdelingen een vergelijkbare vorm en spreiding hebben. Een hoge p-waarde bewijst geen gelijkheid.

Voor twee onafhankelijke groepen biedt de [Mann–Whitney-U-toets](../mann-whitney-u-test-calculator/) een vergelijking. Gebruik voor het vergelijken van gemiddelden onder de gebruikelijke aannames van normaliteit en gelijke varianties een [eenweg-ANOVA](../one-way-anova-calculator/).

## Wanneer gebruik je de Friedmantoets?

Gebruik de Friedmantoets als dezelfde personen drie of meer ontwerpen beoordelen of als je dezelfde objecten onder meerdere condities meet. De uitkomst kan een geordende beoordeling of een numerieke meting zijn. Rijen moeten onderling onafhankelijk zijn. Onder de nulhypothese zijn de labels van de condities binnen elke rij uitwisselbaar.

Plak een rechthoekig bereik uit een spreadsheet. Houd de condities voor elke persoon in dezelfde volgorde. Verwijder kopteksten en ID-kolommen, gebruik je lokale decimaalteken en controleer ontbrekende metingen in de bron. Nul telt als meting. De calculator werkt lokaal en vereist volledige rijen.

## Voorbeeld met gelijke beoordelingen

Laad het voorbeeld om drie ontwerpen te vergelijken die door 12 personen zijn beoordeeld. De eerste persoon gaf de scores 2, 4 en 4. De laagste score krijgt rang 1. De gelijke scores delen rang 2 en 3 en krijgen dus elk 2,5. Na afzonderlijke rangschikking per rij zijn de gemiddelde rangen 1,125, 2,083 en 2,792.

De voor gelijke waarden gecorrigeerde toetsingsgrootheid is Q ≈ 17,522 met 2 vrijheidsgraden. De benaderde p-waarde is 0,000157 en Kendalls W is ongeveer 0,730. Het derde ontwerp krijgt doorgaans hogere beoordelingen. De algemene toets alleen laat niet zien welke paren verschillen.

## De resultaten lezen

- Q meet hoeveel de rangsommen afwijken van gelijke totalen. De benaderde p-waarde komt uit de rechterstaart van een chikwadraatverdeling met één vrijheidsgraad minder dan het aantal condities.
- Kendalls W deelt Q door het product van het aantal rijen en de vrijheidsgraden. De waarde loopt van 0 bij gelijke rangsommen tot 1 bij volledige overeenstemming in de volgorde. Als alle waarden binnen elke rij gelijk zijn, is er geen volgorde om te toetsen.
- Controleer bij weinig rijen, weinig condities of veel gelijke waarden de benadering met een permutatietoets die labels binnen rijen door elkaar haalt. De waarschuwing volgt de [richtlijnen van SciPy voor de steekproefomvang](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Overweeg voor twee gepaarde condities de [Wilcoxon-toets voor gepaarde waarnemingen](../wilcoxon-signed-rank-test-calculator/). Corrigeer bij meerdere vervolgvergelijkingen voor meervoudig toetsen met bijvoorbeeld de methode van Holm. Gebruik voor onafhankelijke groepen de [Kruskal–Wallis-toets](../kruskal-wallis-test-calculator/).

## Horizontale en verticale FOV omrekenen

Het gezichtsveld (FOV) bepaalt hoeveel van de spelwereld je ziet. De horizontale hoek loopt van de linker- tot de rechterrand, de verticale van boven naar beneden. Kies de hoek die je game gebruikt en vul het aantal graden en de beeldverhouding van het spelvenster in. Met de andere hoek kun je dezelfde uitsnede instellen in een game die de andere as gebruikt.

Bij 16:9 komt 90° horizontaal overeen met ongeveer 58,72° verticaal. Bij 3440 × 1440 geeft diezelfde 90° ongeveer 45,43° verticaal. Vul de werkelijke breedte en hoogte in, want 21:9 is voor deze resolutie een benadering.

## Een platte monitor instellen voor simracen

Kies de schermoptie en vul de zichtbare diagonaal in inches in. Meet in je normale rijhouding de afstand van je ogen tot het midden van het scherm. Een 16:9-monitor van 27 inch op 60 cm beslaat ongeveer 52,96° horizontaal en 31,30° verticaal. Dichterbij worden beide hoeken groter. Controleer de afmetingen met [Schermgrootte en pixeldichtheid berekenen](../screen-size-ppi-calculator/).

De berekening gaat uit van één plat scherm recht voor je. Gebogen schermen, schuin geplaatste zijschermen en games met een vaste referentieverhouding of een schuifregelaar zonder graden vragen om aparte instellingen. De FOV verandert je beeld. Gebruik voor je muis de [eDPI-calculator](../edpi-calculator/).

## Hoe worden de hoeken berekend?

Bij perspectivische projectie met vierkante pixels is de verhouding van de tangensen van de halve hoeken gelijk aan de beeldverhouding. Voor horizontale hoek H en verticale hoek V geldt `tan(H / 2) = tan(V / 2) × width / height`. Deel de halve schermbreedte door de kijkafstand en neem tweemaal de arctangens van de uitkomst voor H. Gebruik voor V de hoogte in plaats van de breedte.

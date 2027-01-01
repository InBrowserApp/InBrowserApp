## Een L-pad voor een tweeter berekenen

Is een tweeter onder dezelfde meetomstandigheden 3 dB gevoeliger dan een woofer, begin dan met 3 dB demping. Vul de impedantie van de luidsprekerunit in en geef de gewenste demping op als positief getal. De calculator berekent twee weerstanden waarmee de ingangsimpedantie in een zuiver ohms model gelijk blijft aan die van de unit.

Sluit de L-pad aan na het hoogdoorlaatfilter van het [scheidingsfilter](../speaker-crossover-calculator/). De twee cirkels links zijn de ingangsklemmen. Zet R1 in serie met de unit en sluit R2 rechtstreeks aan op de twee klemmen van de unit. In het schema staat Z voor de unit. De L-pad vervangt het hoogdoorlaatfilter niet.

## Voorbeeld met een luidsprekerunit van 8 Ω

Voor 6 dB demping heb je ongeveer 3,99 Ω in serie en 8,04 Ω parallel nodig. Bij een ingangsvermogen van 10 W zet R1 ongeveer 4,99 W om in warmte en R2 ongeveer 2,50 W. De unit ontvangt ongeveer 2,51 W.

Kies ‘Weerstanden controleren’ en vul de werkelijke waarden in om te rekenen met onderdelen die je al hebt. Met 4 Ω voor R1 en 8 Ω voor R2 staat over dezelfde unit de helft van de ingangsspanning. De demping is ongeveer 6,02 dB en de ingangsimpedantie is 8 Ω.

## Formules en belastbaarheid

Bij een demping A in decibel en een impedantie Z van de unit is de spanningsverhouding `k = 10^(−A/20)`. De ideale weerstandswaarden zijn `R1 = Z(1 − k)` en `R2 = Zk/(1 − k)`. Bij andere waarden vormt de parallelschakeling van R2 en Z de onderste tak van een [spanningsdeler](../voltage-divider-calculator/). Tel R1 op bij de vervangingsweerstand van die tak om de ingangsimpedantie te vinden.

De werkelijke impedantie van de unit varieert met de frequentie. Controleer de belasting van het scheidingsfilter en de versterker, meet de frequentierespons en houd rekening met de toleranties van de onderdelen. Zorg voor voldoende koeling en kies vermogensweerstanden met een nominaal vermogen boven het berekende vermogensverlies. Volg de aanwijzingen van de fabrikant voor het verlagen van de toegestane belasting bij hogere temperaturen.

## Een LC-kring afstemmen

Kies de te berekenen grootheid en voer de twee bekende waarden in. Een spoel van 10 µH en een condensator van 100 pF resoneren bijvoorbeeld bij ongeveer **5,033 MHz**. Om die spoel op **5 MHz** af te stemmen, kiest u capaciteit en voert u 5 MHz en 10 µH in. De ideale waarde is ongeveer **101,32 pF**. Probeer beschikbare waarden met de [calculator voor condensatorcombinaties](../series-parallel-capacitor-calculator/).

## Hoe werkt LC-resonantie?

Energie beweegt tussen het magnetisch veld van de spoel en het elektrisch veld van de condensator. Bij resonantie zijn de twee [reactanties in grootte](../reactance-calculator/) gelijk. Een ideale LC-seriekring heeft bij resonantie een impedantie van nul, terwijl een ideale LC-parallelkring een oneindige impedantie heeft.

- Resonantiefrequentie in hertz — `f = 1 / (2π√(LC))`
- Inductantie in henry — `L = 1 / ((2πf)²C)`
- Capaciteit in farad — `C = 1 / ((2πf)²L)`

Verdubbeling van één componentwaarde deelt de frequentie door √2. Verdubbeling van beide halveert de frequentie.

## Hoeveel kunnen componenttoleranties de frequentie verschuiven?

Kies de symmetrische tolerantie van elk onderdeel of stel deze in op 0% om de waarde vast te houden. Bij 10 µH ±5% en 100 pF ±10% is de laagste frequentie ongeveer **4,683 MHz** met beide waarden op hun maximum. De hoogste is ongeveer **5,443 MHz** met beide op hun minimum.

Dit zijn de uiterste grenzen van het ideale model. Bij het berekenen van een component gebruikt het bereik de niet-afgeronde berekende waarde. Parasitaire capaciteit, spoelverliezen en belasting kunnen de gemeten respons veranderen. Onderzoek weerstand en bandbreedte met het [RLC-bodediagram](../rc-rlc-bode-plot/).

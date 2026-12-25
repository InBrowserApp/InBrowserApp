## Een weerstand voor een LED kiezen

Voer de gelijkspanning van de voeding, de doorlaatspanning van één LED bij de gewenste stroom, die stroom in milliampère en het aantal identieke LED’s in serie in. Gebruik het datablad. De doorlaatspanning varieert met onderdeel, stroom en temperatuur, ook bij dezelfde kleur.

Bij **5 V** voeding, één LED van **2 V** en **12 mA** doelstroom staat 3 V over de weerstand. De berekende weerstand is 250 Ω. De eerste E24-waarde minstens zo groot is **270 Ω**. Bij deze spanningen geeft dat ongeveer 11,11 mA en 33,33 mW dissipatie.

## Formule voor serieweerstand en E24-waarden

Trek de gezamenlijke LED-spanning af van de voedingsspanning. Deel de resterende spanning door de doelstroom in ampère volgens de [wet van Ohm](/nl/tools/ohms-law-calculator/). Met stroom in milliampère is de formule in ohm `R = 1000 × (Vs − N × Vf) / I`. Als de voeding niet genoeg spanning biedt voor alle LED’s en de weerstand, verminder dan het aantal LED’s in serie.

E24 bevat 24 voorkeurswaarden per decade. Naar boven afronden houdt de geschatte stroom onder nominale omstandigheden op of onder het doel. Controleer de ringen met de [weerstandskleurcodecalculator](/nl/tools/resistor-color-code-calculator/).

## Welk vermogen is nodig?

Het weerstandvermogen in watt is `P = V² / R`, waarbij V de spanning over de weerstand is. Controleer maximale voedingsspanning, minimale LED-doorlaatspanning en minimale weerstand inclusief tolerantie. Houd rekening met warmte en de deratingcurve van de fabrikant. Gebruik de absolute maximale LED-stroom niet als doel.

Gebruik voor elke parallelle tak een aparte weerstand. Deze calculator is voor indicatieschakelingen op lage gelijkspanning. Hoogvermogen-LED’s hebben doorgaans een constante-stroomdriver nodig.

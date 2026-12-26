## Freessnelheid en voeding berekenen

Begin met de snijsnelheid en voeding per tand die de gereedschapsfabrikant opgeeft voor het materiaal en de bewerking. Voer de effectieve snijdiameter in en het aantal tanden dat per omwenteling snijdt. Voer bij een standaard viersnijdende vingerfrees 4 in. Bij het wisselen van eenheid worden de invoerwaarden omgerekend, zodat u een tabel in inches op een metrische CNC-frees kunt gebruiken.

### Van snijsnelheid naar spiltoerental

Bij één omwenteling legt de snijkant een afstand van `π × diameter` af. Gebruik voor een diameter in millimeters en een snijsnelheid in m/min `toerental = 1000 × snijsnelheid / (π × diameter)`. Vervang bij inches en voet per minuut (SFM) 1000 door 12.

De voeding per tand, in gereedschapstabellen vaak chip load genoemd, is de afstand die de frees tussen opeenvolgende tanden aflegt. Vermenigvuldig deze met het effectieve aantal tanden voor de voeding per omwenteling en vervolgens met het spiltoerental voor de tafelvoeding in mm/min of inch per minuut (IPM).

### Wat als de machine de gewenste waarde niet haalt?

Een frees van 10 mm bij 120 m/min geeft ongeveer 3819,72 omw/min. Naar beneden afgerond op 3819 omw/min geeft dit met vier tanden en 0,05 mm per tand `3819 × 4 × 0,05 = 763,8 mm/min`.

Als de voeding beperkt is tot 600 mm/min, moet de spil vertragen tot `600 / (4 × 0,05) = 3000 omw/min` om dezelfde voeding per tand te behouden. De werkelijke snijsnelheid daalt tot ongeveer 94,25 m/min. Is het maximum van de spil nog lager, dan geldt die grens.

Controleer of het resulterende toerental boven het minimum van de spil ligt en of de lagere snijsnelheid geschikt is voor gereedschap en werkstuk. Radiale aangrijping, spaandikteverdunning, uitsteeklengte van het gereedschap en machinestijfheid beïnvloeden de geschikte voeding per tand. De calculator compenseert deze factoren niet.

Gebruik voor cirkelvormige gatenpatronen de [steekcirkelcalculator](/nl/tools/bolt-circle-calculator/) voor de middelpuntcoördinaten. U kunt ook vooraf een [CAD-tekening opmeten](/nl/tools/cad-measurement/).

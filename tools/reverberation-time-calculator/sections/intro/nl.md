## De nagalmtijd van een ruimte schatten

RT60 is de tijd waarin het geluidsniveau met 60 dB daalt nadat de bron stopt. Vul de **Lengte**, **Breedte** en **Hoogte** van de rechthoekige ruimte aan de binnenkant in, in meter of voet. Voer onder **Vloer**, **Plafond** en **Wanden** de absorptiecoëfficiënten in. De schattingen en uitdovingscurven worden bijgewerkt zodra je iets verandert.

## Absorptiecoëfficiënten kiezen

Een coëfficiënt van 0 staat voor een perfect reflecterend oppervlak en 1 voor volledige absorptie. Gebruik waarden uit de productgegevens voor dezelfde octaafband, bijvoorbeeld 500 Hz. Het veld voor de wanden geldt voor alle vier de wanden samen. Gebruik bij verschillende materialen het gemiddelde van hun coëfficiënten, gewogen naar oppervlak. In een ruimte van 6 × 4 × 2,7 m met coëfficiënten van 0,15 voor de vloer, 0,10 voor het plafond en 0,20 voor de wanden is het equivalente absorptieoppervlak 16,8 m². De geschatte nagalmtijd is ongeveer 0,62 s met Sabine en 0,57 s met Eyring.

## De schattingen van Sabine en Eyring vergelijken

Sabine schat RT60 met `0.161 × V / A`. `V` is het volume in kubieke meters en `A` is de som van de oppervlakken, elk vermenigvuldigd met de eigen coëfficiënt. Eyring gebruikt `0.161 × V / [−S × ln(1 − A/S)]`, waarin `S` het totale oppervlak is. Bij een lage gemiddelde absorptie liggen de uitkomsten dicht bij elkaar. Bij een hogere absorptie lopen ze uiteen. Elke curve toont het relatieve geluidsniveau vanaf het moment dat de bron stopt tot het niveau −60 dB bereikt.

## Wat het ruimtemodel beschrijft

Beide formules gaan ervan uit dat het geluid zich door de hele ruimte verspreidt en dat de absorptie over de oppervlakken verdeeld is. De berekening gebruikt de oppervlakteabsorptie in één frequentieband. Absorptie door de lucht blijft buiten beschouwing. In een echte ruimte kan geluid per frequentie en positie anders uitdoven, vooral dicht bij een laagfrequente resonantie. Vergelijk verschillende akoestische maatregelen met de schatting en controleer het resultaat in de ruimte met een meting.

## Welk koellichaam heb ik nodig?

Gebruik de maximaal toelaatbare thermische weerstand om koellichamen te selecteren voor één vermogenshalfgeleider bij constante belasting. Een lagere waarde in °C/W betekent dat de temperatuur bij dezelfde warmtestroom minder stijgt. De getalswaarde in K/W is gelijk. Vergelijk de specificaties bij de luchtstroom en montagestand die je in de kast verwacht.

Vul het **vermogen dat als warmte vrijkomt** in. Het vermogen dat aan de belasting wordt geleverd, telt niet mee. Bij een spanningsval van 5 V en een stroom van 2 A dissipeert een lineaire spanningsregelaar ongeveer 10 W als je het eigen stroomverbruik verwaarloost. Voor een ohmse belasting kun je het vermogen berekenen met de [calculator voor de wet van Ohm](../ohms-law-calculator/).

Gebruik de hoogste verwachte luchttemperatuur bij het koellichaam. Kies een ontwerpgrens onder de absoluut maximale junctietemperatuur van de halfgeleider. Zoek **RθJC** op voor het deel van de behuizing dat contact maakt met het koellichaam. Gebruik **RθCS** voor de warmtegeleidende pad of koelpasta en het montagecontact. De thermische weerstand van junctie naar omgeving kan geen van beide waarden vervangen.

## Hoe bereken je de thermische weerstand van het koellichaam?

De maximaal toegestane thermische weerstand van koellichaam naar omgeving volgt uit `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Bij 10 W, een omgevingstemperatuur van 40 °C, een junctielimiet van 100 °C, 1,5 °C/W van junctie naar behuizing en 0,5 °C/W tussen behuizing en koellichaam mag de thermische weerstand van het koellichaam **hoogstens 4 °C/W** zijn. Het getoonde maximum wordt zo nodig naar beneden afgerond.

Vul 3 °C/W in om de temperaturen voor een mogelijk koellichaam te controleren. Begin bij 40 °C en tel er 30 °C voor het koellichaam, 5 °C voor de contactlaag en 15 °C voor de halfgeleider bij op. De voet van het koellichaam bereikt 70 °C, de behuizing 75 °C en de junctie 90 °C. Er blijft 10 °C marge over.

## Wanneer geldt deze schatting?

Dit model van thermische weerstanden in serie gaat ervan uit dat vrijwel alle warmte via de behuizing en het koellichaam wordt afgevoerd. Het houdt geen rekening met aanzienlijke warmteafvoer via de printplaat, gedeelde koellichamen of korte vermogenspulsen. Luchtstroom, contactdruk en verliesvermogen kunnen tijdens het gebruik veranderen. Controleer de temperaturen onder de ongunstigste omstandigheden voordat je op de schatting vertrouwt.

## TCX-trainingsgegevens exporteren voor Excel

Open een UTF-8 `.tcx`-activiteit of parcours, controleer het voorbeeld en download een UTF-8 CSV. Elk trackpunt wordt één rij in bestandsvolgorde. Gebruik ronde- en tracknummers om metingen te groeperen. Tijdstempels behouden hun oorspronkelijke tijdzone-offset. Registratie-intervallen kunnen variëren, gebruik daarom de tijdkolom voor grafieken.

## De metingen lezen

Alleen kolommen met gegevens verschijnen. Een indoorrit kan bijvoorbeeld `heart_rate_bpm` en `power_w` bevatten zonder route. Een lege cel betekent dat de meting ontbreekt of ongeldig is. Een vastgelegde 0 W blijft nul. Afstand en hoogte zijn in meters en snelheid in meters per seconde.

Snelheid, watt en loopcadans komen uit Garmin TPX-extensies. De CSV houdt loopcadans apart van fietscadans en geeft het oorspronkelijke aantal per minuut. Sommige apparaten tellen dubbele passen, zodat 85 kan overeenkomen met 170 stappen per minuut.

## Wat blijft privé?

De verwerking blijft in je browser. GPS-coördinaten staan standaard uit. De CSV gebruikt Engelse kolomnamen en decimale punten en laat namen, notities en rondeoverzichten weg. Tijden en sensormetingen kunnen een training nog steeds identificeren. Open de [TCX-viewer](../tcx-viewer/) om een route te bekijken. Gebruik [FIT naar CSV](../fit-to-csv-converter/) voor een FIT-bestand.

## Trainingsmetingen uit een FIT-bestand exporteren

Open een `.fit`-activiteit of parcours van een Garmin-horloge, fietscomputer of trainingsapp. Controleer het voorbeeld en download een UTF-8 CSV voor Excel of een ander spreadsheetprogramma. De verwerking blijft in je browser. GPS-coördinaten staan standaard uit. Ook zonder die coördinaten kunnen tijdstempels en sensormetingen persoonlijke gegevens zijn.

## De CSV lezen

Elk FIT-record wordt één rij in de oorspronkelijke volgorde. Registratie-intervallen kunnen variëren. Gebruik de UTC-tijdstempels om een training in de tijd uit te zetten. Relatieve tijdstempels worden geen kalenderdatums. Als het bestand meerdere samengevoegde FIT-bestanden bevat, duidt het bestandsnummer elk deel aan.

Kolommen verschijnen alleen als gegevens beschikbaar zijn. Lege cellen betekenen dat een meting ontbreekt. Een indoorfietstraining kan bijvoorbeeld `power_w` en `heart_rate_bpm` bevatten zonder GPS-spoor. Een vermogen van 0 W blijft nul. Snelheid is in meter per seconde, afstand en hoogte in meter. Uitgebreide snelheids- en hoogtevelden krijgen voorrang op de standaardvelden.

## Wat de export weglaat

De CSV gebruikt vaste Engelse kolomnamen en decimale punten. Ze bevat gangbare recordvelden en laat rondeoverzichten, gebeurtenissen en aangepaste ontwikkelaarsvelden weg. Cadans staat in cycli per minuut zoals vastgelegd en kan afwijken van stappen per minuut in een hardloopapp. Open de [FIT-viewer](../fit-viewer/) om de route te bekijken of GPX te downloaden. Gebruik [GPX naar CSV](../gpx-to-csv-converter/) voor een GPX-spoor.

## Tijdstempels aan een GPX-track toevoegen

Een in een kaarteditor getekende track kan posities zonder tijden bevatten. Open het GPX-bestand, stel de start in UTC in en vul een gemiddelde snelheid of totale duur in om een rit in een afspeelapp te bekijken. Controleer de geschatte eindtijd en download het nieuwe bestand. De tijdstempels zijn een simulatie en herstellen geen opgenomen reis.

Een track van 6 km bij 12 km/h duurt bijvoorbeeld 30 minuten. Bij een start om 09:00 UTC ligt een punt na 2 km op 09:10 en het einde op 09:30. Met 30 minuten krijg je dezelfde tijden.

## Hoe worden tijden verdeeld?

Elk punt krijgt een aandeel van de verstreken tijd evenredig met de afgelegde afstand. De afstand volgt de grootcirkelboog tussen opeenvolgende punten en negeert hoogte. Punten dicht bij elkaar krijgen kleinere tijdsverschillen. Dubbele posities kunnen een tijdstempel delen en tijden worden op milliseconden afgerond.

Tracks en segmenten volgen de bestandsvolgorde. Een nieuw segment begint wanneer het vorige eindigt, zonder afstand over de onderbreking toe te voegen. De schatting bevat geen stops of snelheidsveranderingen.

## Wat verandert er in het bestand?

De download voegt de tijd van elk trackpunt (`trkpt`) toe of vervangt die. Hoogtes, extensies, routes en waypoints blijven behouden. Het origineel blijft op je apparaat. De kopie bevat nog steeds locatiegegevens. Gebruik de [GPX-tracktrimmer](../gpx-track-trimmer/) om privésecties te verwijderen.

Heeft de track al nauwkeurige intervallen maar stond de klok verkeerd, gebruik dan de [GPX-tijdverschuiver](../gpx-time-shifter/) om die intervallen te behouden.

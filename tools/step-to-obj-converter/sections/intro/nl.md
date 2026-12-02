## STEP of STP naar Wavefront OBJ converteren

Kies **Bestand openen** of sleep een `.step`- of `.stp`-model naar de converter. Exporteer een samenstelling met alle onderdelen in één STEP-bestand voordat je het converteert. Kies **Voorbeeld proberen** om een montagebeugel te converteren. Download het `.obj`-bestand en open het in de [OBJ-viewer](../obj-viewer/) of in je 3D-modelleersoftware. De conversie gebeurt lokaal in je browser.

## Plaatsing, schaal en assen behouden

OBJ slaat coördinaten zonder eenheid op. Deze converter drukt ze uit in millimeters. Een rand van 60 mm heeft in het OBJ-bestand dus een lengte van 60 coördinaateenheden. Kies millimeters bij het importeren of pas de schaal aan als je project meters gebruikt. De assen van het STEP-model en de posities van de onderdelen blijven behouden. Vraagt je software bij het importeren welke as omhoog wijst? Kies dan de oriëntatie van het oorspronkelijke model.

## Wat het OBJ-bestand overneemt

De converter verdeelt ondersteunde CAD-oppervlakken in driehoeken, geeft geëxporteerde onderdelen een eigen objectnaam en neemt waar mogelijk de normaalvectoren van hoekpunten over. Gebogen oppervlakken worden benaderd met driehoeken. Bewaar daarom het STEP-bestand om de oorspronkelijke CAD-geometrie te bewerken of op te meten. Het `.obj`-bestand bevat de geometrie. Gebruik de [STEP naar GLB-converter](../step-to-glb-converter/) als je ook ondersteunde kleuren van lichamen en vlakken in één bestand wilt bewaren.

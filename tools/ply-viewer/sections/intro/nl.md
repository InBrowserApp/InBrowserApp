## Een PLY-puntenwolk of PLY-net openen

Open of sleep een `.ply`-bestand om het in 3D te bekijken. De viewer leest PLY-tekstbestanden in ASCII en de binaire varianten met little-endian en big-endian bytevolgorde. Je kunt puntenwolken uit scans en polygoonnetten uit 3D-programma’s bekijken. Het bestand blijft op je apparaat. Probeer het gekleurde terreinvoorbeeld om eerst een puntenwolk te verkennen.

## Punten, oppervlakken en kleuren bekijken

Sleep om te draaien en scroll of knijp om te zoomen. Pas bij een puntenwolk de **Puntgrootte** aan om punten die ver uit elkaar liggen beter te zien of dicht bij elkaar liggende punten te onderscheiden. De puntgrootte verandert het voorbeeld op het scherm. Bij netten kun je naar het draadmodel overschakelen of de afstand tussen twee punten op het oppervlak meten.

PLY-bestanden kunnen voor elk punt of hoekpunt van een net een aparte RGB-kleur opslaan. Als het bestand kleuren bevat, gebruikt de viewer die. Standaardgeometrie in PLY slaat coördinaten op en kan veelhoekige vlakken beschrijven die hoekpunten verbinden. De viewer verdeelt die veelhoeken in driehoeken voor de weergave.

## Aantallen en afmetingen aflezen

**Punten** geeft het aantal posities in een puntenwolk aan. Bij netten geeft **Hoekpunten** het aantal hoekpunten in het bestand aan en **Driehoeken** het aantal driehoeken van het weergegeven net. De totale afmetingen zijn gebaseerd op de coördinaten in het bestand. PLY legt geen standaardlengte-eenheid vast. Gebruik de eenheid van de oorspronkelijke scanner of exportinstellingen om de waarden te interpreteren.

Open een net dat als STL is opgeslagen in de [STL-viewer](../stl-viewer/).

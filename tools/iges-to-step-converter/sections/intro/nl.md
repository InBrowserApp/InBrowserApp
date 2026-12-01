## Een IGES-model naar STEP converteren

Open een `.igs`- of `.iges`-bestand of kies **IGES-voorbeeld proberen**. Zodra de conversie begint, laadt de converter de CAD-engine Open CASCADE en schrijft hij een `.step`-bestand, ook wel STP genoemd. Kies **STEP downloaden** om het bestand in een CAD-programma te importeren of met iemand te delen die met STEP werkt. Je model blijft op dit apparaat.

IGES en STEP zijn neutrale CAD-uitwisselingsformaten waarmee je modellen tussen programma’s kunt delen. STEP slaat krommen, oppervlakken, schillen en volumedelen die kunnen worden overgezet op als CAD-geometrie. De export draait om geometrie en topologie. De oorspronkelijke modelleringsgeschiedenis en IGES-tekenannotaties blijven in het bronbestand.

## De fysieke afmetingen behouden

De converter leest de lengte-eenheid uit het IGES-bestand en schrijft STEP-coördinaten in millimeters. Een onderdeel van 2 inch breed is in het geëxporteerde bestand even breed, namelijk 50,8 mm. Open oppervlakken in een IGES-bestand kunnen als oppervlakken worden geëxporteerd. Volumedelen die met succes worden overgezet, blijven volumedelen.

## Het geconverteerde STEP-bestand controleren

Open het gedownloade bestand in de [STEP-viewer](../step-viewer/) om de vorm en buitenmaten te controleren. Gebruik de [IGES-viewer](../iges-viewer/) om het bronbestand vóór de conversie te bekijken. Heb je een lichtgewicht model nodig voor weergave op het web, gebruik dan de [STEP naar GLB-converter](../step-to-glb-converter/) om STEP in een polygonennet om te zetten. [Open CASCADE-documentatie over gegevensuitwisseling](https://dev.opencascade.org/doc/overview/html/occt_user_guides__de.html)

## STL of OBJ naar GLB converteren

Kies een STL- of OBJ-bestand of probeer een voorbeeldmodel. Selecteer voor een OBJ met texturen het OBJ-bestand, de MTL-materiaalbibliotheek en de PNG-, JPEG- of WebP-texturen tegelijk. De converter slaat het polygonennet, de ondersteunde materialen en de afbeeldingen op in één binair glTF 2.0-bestand. Draai het model in het voorbeeld om het resultaat te controleren en kies daarna **GLB downloaden**. De hele conversie gebeurt op je apparaat.

Gebruik GLB als je één bestand nodig hebt voor een website, presentatie of 3D-viewer. STL bevat meestal driehoeken voor 3D-printen. OBJ kan ook benoemde groepen, textuurcoördinaten en verwijzingen naar materialen bevatten. Die gegevens gaan mee als de bijbehorende bestanden beschikbaar zijn.

## OBJ-materialen en texturen meenemen

Behoud de oorspronkelijke bestandsnamen waarnaar de OBJ- en MTL-bestanden verwijzen. Kies **Map openen** als texturen in submappen staan of dezelfde bestandsnaam hebben. Heb je het OBJ-bestand al geopend, kies dan **Materialen en texturen toevoegen** om de bijbehorende MTL en afbeeldingen toe te voegen. Als bestanden ontbreken, maakt de converter een GLB met de materialen die wel beschikbaar zijn.

De converter behoudt ondersteunde diffuse kleuren, dekking en basiskleurtexturen. Complexe eigenschappen van oudere shaders kunnen er in glTF-viewers anders uitzien. Probeer het OBJ-voorbeeld met textuur om te zien hoe het model, het materiaalbestand en de afbeelding samen één GLB worden.

## Modelgrootte en oriëntatie laten overeenkomen

GLB gebruikt meters en de Y-as wijst omhoog. STL en OBJ leggen geen standaardlengte-eenheid voor hun coördinaten vast. Kies bij **Eenheid van het bronmodel** de eenheid die is gebruikt in het programma waarmee je het model hebt geëxporteerd. Een STL van 50 eenheden breed die in millimeters is getekend, is bijvoorbeeld 0,05 meter breed in het GLB-bestand. Voor STL zijn de standaardinstellingen millimeters en de Z-as omhoog. Voor OBJ zijn dat meters en de Y-as omhoog.

Gebruik **Verticale as** als in het bronmodel een andere as omhoog wijst. Open het gedownloade bestand in de [GLB- en glTF-viewer](../gltf-viewer/) om het afzonderlijk te controleren. Gebruik [STL-netreparatie](../stl-mesh-repair/) als je het net voor 3D-printen eerst wilt controleren of repareren.

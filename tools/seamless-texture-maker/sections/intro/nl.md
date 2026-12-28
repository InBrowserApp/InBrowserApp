## Zo maak je een naadloze textuur van een foto

Kies een gelijkmatig belichte close-up van steen, zand, gras of papier. Schakel tussen **Origineel** en **Getegeld** om een herhaling van 3 × 3 voor en na het mengen te vergelijken. Bekijk de naden waar vier hoeken samenkomen. Controleer met **Enkele tegel** de afbeelding die je gaat downloaden.

Begin met 20% overlap. Vergroot die als een rechte lijn nog opvalt. Verklein die als details dubbel verschijnen. De tool mengt tegenoverliggende randen horizontaal en verticaal, inclusief transparantie. De tool kan geen steenlagen uitlijnen, een sterke schaduw verwijderen of een opvallend object verbergen dat in elke tegel terugkomt. [Snijd de afbeelding eerst bij](../image-cropper/) om die kenmerken weg te laten.

## Waarom is de PNG kleiner dan mijn afbeelding?

De overlap gebruikt een deel van de foto twee keer. Bij een foto van **1000 × 600 px** met 20% delen de linker- en rechterrand een strook van 200 px en de boven- en onderrand een strook van 120 px. De resulterende tegel is **800 × 480 px**. Elke overlap wordt afgerond op hele pixels met een minimum van drie pixels.

## Je herhaalbare textuur gebruiken

De download bevat in elke voorbeeldmodus één PNG-tegel. Stel voor een webachtergrond `background-repeat: repeat` in CSS in. Gebruik bij een 3D-materiaal herhaling op beide assen. Voor een hoogtekaart in grijstinten kan de [normaalkaartgenerator](../normal-map-generator/) de randen laten aansluiten bij het berekenen van oppervlaktedetails.

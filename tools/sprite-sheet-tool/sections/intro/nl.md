## PNG-sprites bundelen in een textuuratlas

Open **Sprites bundelen** en voeg afzonderlijke stilstaande PNG-afbeeldingen toe. De sprites mogen verschillende afmetingen hebben. De tool plaatst ze dicht bij elkaar op hun oorspronkelijke pixelschaal en behoudt de transparantie en oriëntatie. Stel **Ruimte tussen sprites (px)** in om ruimte tussen aangrenzende sprites te laten. Controleer het voorbeeld en de afmetingen van de atlas.

## Een spritesheet splitsen op raster of coördinaten

Open **Sheet splitsen** en kies een PNG-atlas. Kies **Raster** voor cellen van dezelfde grootte en vul het aantal rijen en kolommen in. Houd rekening met tussenruimte en een buitenmarge die al in de afbeelding aanwezig zijn. Controleer de kaders voordat je opslaat. Kies voor een onregelmatige indeling **Atlas-JSON** en voeg een bestand met bijbehorende coördinaten toe, bijvoorbeeld een bestand van deze tool. De ondersteunde JSON Hash-indeling beschrijft sprites zonder rotatie of bijsnijding.

## De atlas of losse PNG’s opslaan

Kies **Atlas als ZIP downloaden** voor het PNG-bestand van de atlas en de bijbehorende JSON. In de JSON staan pixelcoördinaten en afmetingen waarmee een compatibele game-engine elke sprite op naam kan vinden. Met **Sprites als ZIP downloaden** krijg je één PNG per frame. De bestandsnamen komen uit de JSON of volgen de leesvolgorde van het raster. De tool verwerkt statische spritesheets lokaal in je browser.

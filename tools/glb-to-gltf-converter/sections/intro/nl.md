## Een GLB naar losse glTF-bestanden converteren

Open een binair glTF 2.0-model met de extensie `.glb` of probeer het voorbeeld met textuur. Kies **glTF-ZIP downloaden** om het leesbare `.gltf`-bestand, de eventuele `.bin`-buffer en de uitgepakte textuurafbeeldingen op te slaan. Pak de ZIP uit voordat je de glTF in een editor of viewer opent. Houd de bestanden en de textuurmap bij elkaar zodat het model zijn bronnen kan vinden.

glTF met losse bestanden is handig om de JSON van een scène te bekijken, een textuur te vervangen of afzonderlijke bronbestanden te bewerken en versies ervan te beheren. De conversie behoudt de oorspronkelijke scène, materialen, animaties en verwijzingen naar extensies. Binaire geometrie en gecomprimeerde gegevens van het net behouden hun oorspronkelijke indeling. Alles gebeurt in je browser.

## Afzonderlijke textuurafbeeldingen uitpakken

Onder **Uitgepakte texturen** staan de afbeeldingen die in het GLB-bestand zijn opgeslagen. Kies **Downloaden** naast een afbeelding om deze los op te slaan. De oorspronkelijke afbeeldingsgegevens en codering blijven behouden, zowel voor gewone PNG- en JPEG-bestanden als voor extensie-indelingen zoals WebP en KTX2. Je kunt een KTX2-afbeelding downloaden voor een geschikte editor, ook als de browser geen miniatuur kan weergeven.

Texturen die als verwijzingen naar externe bestanden zijn opgeslagen, staan apart vermeld. Bewaar die bestanden bij de geëxporteerde glTF en houd de oorspronkelijke relatieve paden aan. Een model kan ook effen materiaalkleuren gebruiken en geen afbeeldingen bevatten.

## De geëxporteerde glTF met de bijbehorende bestanden openen

Open het `.gltf`-bestand samen met de `.bin` en de texturen in de [GLB- en glTF-viewer](../gltf-viewer/) of kies de uitgepakte map als de texturen in submappen staan. Uit een GLB met ingesloten geometrie en één PNG-textuur krijg je bijvoorbeeld een glTF-document, een binaire geometriebuffer en één textuurbestand. Gebruik de [glTF naar GLB-converter](../gltf-to-glb-converter/) om losse bestanden weer in één GLB te verpakken. [glTF 2.0-bestandsindeling](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

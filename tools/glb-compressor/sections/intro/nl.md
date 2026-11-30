## Een GLB-model comprimeren in je browser

Open of sleep een `.glb`-bestand waarin alle bronnen zijn opgenomen, kies wat je wilt comprimeren en selecteer **GLB comprimeren**. Vergelijk de oorspronkelijke en gecomprimeerde bestandsgrootte en download de kleinste versie. Als het bestand met deze instellingen niet kleiner wordt, bewaar je het origineel. Je model blijft op je apparaat.

**Geometrie comprimeren** past Meshopt toe op ondersteunde hoekpunt- en indexgegevens. De opslagwijze verandert, terwijl de oorspronkelijke waarden, het aantal driehoeken, de materialen en de animatiegegevens behouden blijven. Als het bestand al geometriecompressie gebruikt, valt er mogelijk weinig meer te besparen.

## Ingesloten texturen verkleinen

Met **Kleurtexturen omzetten naar WebP** kun je ingesloten kleurtexturen in PNG en JPEG verkleinen. Verlaag de **Textuurkwaliteit** voor een kleiner bestand, of stel de **Maximale textuurgrootte** in om de langste zijde te verkleinen met behoud van de verhoudingen. Grote texturen nemen vaak een groot deel van de bestandsgrootte van een gedetailleerd model in.

Omzetten naar WebP kan details in de afbeelding veranderen. Normal maps, andere gegevenstexturen en kleurtexturen met een alfamasker behouden hun bestaande indeling. Vergelijk het resultaat op de afstand en bij de belichting die je wilt gebruiken.

## Controleren of de viewer compatibel is

Het resultaat vermeldt welke compressie-extensies zijn toegevoegd. Voor glTF 2.0 moet de viewer de extensies ondersteunen die het bestand gebruikt, zoals `EXT_meshopt_compression` of `EXT_texture_webp`. Open het gedownloade bestand in de [GLB- en glTF-viewer](/tools/gltf-viewer/) om het model en de materialen te controleren voordat je het deelt.

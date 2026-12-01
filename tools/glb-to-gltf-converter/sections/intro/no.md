## Konverter GLB til separate glTF-filer

Åpne en binær glTF 2.0-modell med filendelsen `.glb`, eller prøv eksempelet med tekstur. Velg **Last ned glTF som ZIP** for å lagre den lesbare `.gltf`-filen, eventuell `.bin`-buffer og teksturbildene. Pakk ut arkivet før du åpner glTF-filen i et redigeringsprogram eller en viser. Behold filene og teksturmappen sammen slik at modellen finner ressursene sine.

glTF med separate filer er nyttig når du vil se på scenens JSON, bytte ut en tekstur eller redigere og versjonshåndtere enkeltressurser. Konverteringen bevarer den opprinnelige scenen, materialene, animasjonene og referansene til utvidelser. Binær geometri og komprimerte nettdata beholder originalformatet. Alt skjer i nettleseren.

## Trekk ut individuelle teksturbilder

Under **Uthentede teksturer** finner du bildene som ligger i GLB-filen. Velg **Last ned** ved siden av et bilde for å lagre det separat. Verktøyet beholder de opprinnelige bildedataene og kodingen, både i vanlige PNG- og JPEG-filer og i formater som støttes via utvidelser, som WebP eller KTX2. Du kan laste ned et KTX2-bilde for å åpne det i et kompatibelt redigeringsprogram, selv om nettleseren ikke viser et miniatyrbilde.

Teksturer som viser til eksterne filer, står i en egen liste. Behold filene på de opprinnelige relative filbanene, med den eksporterte glTF-filen som utgangspunkt. En modell kan også bruke ensfargede materialer uten bilder.

## Åpne eksportert glTF med tilhørende filer

Åpne `.gltf` sammen med `.bin`-filen og teksturene i [GLB- og glTF-viseren](../gltf-viewer/), eller velg den utpakkede mappen hvis teksturene ligger i undermapper. En GLB med innebygd geometri og én PNG-tekstur blir for eksempel til et glTF-dokument, en binær geometribuffer og én teksturfil. Bruk [glTF til GLB-konvertereren](../gltf-to-glb-converter/) for å pakke separate filer i én GLB igjen. [Filformatet glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

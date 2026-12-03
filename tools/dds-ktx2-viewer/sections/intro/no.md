## Åpne en DDS- eller KTX2-tekstur

Velg **Åpne tekstur** eller dra en `.dds`- eller `.ktx2`-fil til viseren. Verktøylinjen viser de opprinnelige dimensjonene i piksler og teksturens koding. Velg **Prøv et eksempel** for å se en tekstur med både gjennomsiktige og halvgjennomsiktige områder. Filen behandles lokalt i nettleseren.

## Kontroller farge og gjennomsiktighet

**Farge** viser originalbildet med gjennomsiktige områder mot et sjakkbrettmønster. Det gjør det enkelt å oppdage en bakgrunn eller uventede kanter på en spillsprite eller 3D-ressurs. Velg **Alfa** for å se tetthetsverdiene alene. Svart viser helt gjennomsiktige piksler, hvitt viser helt ugjennomsiktige piksler, og grått viser delvis tetthet. En tekstur uten gjennomsiktighet vises som hvit i denne visningen.

## Hvilke DDS- og KTX2-formater kan jeg forhåndsvise?

Viseren støtter vanlige 2D-DDS-teksturer kodet som DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) eller ukomprimert BGRA8. For KTX2 støttes Basis Universal ETC1S, Basis Universal UASTC og RGBA8. DDS (DirectDraw Surface) brukes ofte i spill. KTX2 (Khronos Texture 2) brukes til grafikkressurser, blant annet teksturer som distribueres med glTF-modeller.

Forhåndsvisningen viser bildenivået i full oppløsning. Kubekart, teksturarrayer, volumteksturer og andre kodingsformater som BC7 DDS og HDR KTX2 støttes ikke. Visning krever WebGL 2. Komprimerte DDS-teksturer krever også nettleserstøtte for S3TC-teksturkomprimering.

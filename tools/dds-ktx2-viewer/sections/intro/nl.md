## Een DDS- of KTX2-textuur openen

Kies **Textuur openen** of sleep een `.dds`- of `.ktx2`-bestand naar de viewer. De werkbalk toont de oorspronkelijke afmetingen in pixels en de textuurcodering. Kies **Voorbeeld proberen** om een textuur met transparante en halftransparante gebieden te bekijken. Je bestand wordt lokaal in je browser verwerkt.

## Kleur en transparantie controleren

**Kleur** toont de oorspronkelijke afbeelding met transparante gebieden op een dambordpatroon. Zo zie je eenvoudig een achtergrond of onverwachte randen bij een gamesprite of 3D-asset. Kies **Alfa** om alleen de dekkingswaarden te bekijken. Zwart staat voor volledig transparante pixels, wit voor volledig dekkende pixels en grijs voor gedeeltelijke dekking. Een textuur zonder transparantie verschijnt in deze weergave wit.

## Welke DDS- en KTX2-formaten kan ik bekijken?

De viewer ondersteunt standaard 2D-DDS-texturen met DXT1- (BC1), DXT3- (BC2) of DXT5-codering (BC3), of ongecomprimeerd BGRA8. Voor KTX2 worden Basis Universal ETC1S, Basis Universal UASTC en RGBA8 ondersteund. DDS (DirectDraw Surface) wordt vaak gebruikt in games. KTX2 (Khronos Texture 2) wordt gebruikt voor grafische assets, waaronder texturen die met glTF-modellen worden geleverd.

De voorvertoning toont het afbeeldingsniveau op volledige resolutie. Cubemaps, textuurarrays, volumetexturen en andere coderingen zoals BC7 DDS en HDR KTX2 worden niet ondersteund. Voor weergave is WebGL 2 vereist. Gecomprimeerde DDS-texturen vereisen ook browserondersteuning voor S3TC-textuurcompressie.

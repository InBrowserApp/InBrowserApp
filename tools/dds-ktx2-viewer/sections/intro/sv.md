## Öppna en DDS- eller KTX2-textur

Välj **Öppna textur** eller dra en `.dds`- eller `.ktx2`-fil till visaren. Verktygsfältet visar de ursprungliga måtten i pixlar och texturens kodning. Välj **Prova ett exempel** för att se en textur med både genomskinliga och halvgenomskinliga områden. Filen bearbetas lokalt i webbläsaren.

## Kontrollera färg och genomskinlighet

**Färg** visar originalbilden med genomskinliga områden mot ett schackrutemönster. Då är det lätt att upptäcka en bakgrund eller oväntade kanter på en spelsprite eller 3D-resurs. Välj **Alfa** för att se enbart opacitetsvärdena. Svart visar helt genomskinliga pixlar, vitt visar helt ogenomskinliga pixlar och grått visar delvis opacitet. En textur utan genomskinlighet visas som vit i den här vyn.

## Vilka DDS- och KTX2-format kan jag förhandsvisa?

Visaren stöder vanliga 2D-DDS-texturer kodade som DXT1 (BC1), DXT3 (BC2), DXT5 (BC3) eller okomprimerad BGRA8. För KTX2 stöds Basis Universal ETC1S, Basis Universal UASTC och RGBA8. DDS (DirectDraw Surface) används ofta i spel. KTX2 (Khronos Texture 2) används för grafikresurser, bland annat texturer som distribueras med glTF-modeller.

Förhandsvisningen visar bildnivån med full upplösning. Kubkartor, texturarrayer, volymtexturer och andra kodningar som BC7 DDS och HDR KTX2 stöds inte. WebGL 2 krävs för visning. Komprimerade DDS-texturer kräver också att webbläsaren stöder S3TC-texturkomprimering.

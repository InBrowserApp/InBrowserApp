## Slå ihop 3MF-delar till en sammanställning

Välj **Slå ihop delar** och öppna en eller flera `.3mf`-filer. Verktyget samlar de placerade objekten i en enda 3MF-sammanställning och behåller deras läge, rotation och storlek. Delar som har placerats för att passa ihop i ett CAD-program behåller till exempel den placeringen i den nya filen. Välj **Ladda ner 3MF** för att spara sammanställningen. Prova exemplet för att se hur det fungerar med flera delar.

## Dela upp en 3MF-fil i enskilda delar

Välj **Dela upp delar** och öppna en 3MF-fil. Varje objekt som placerats på byggplattan sparas som en separat fil. Om det bara finns en sammanställning av komponenter på byggplattan delar verktyget upp komponenterna direkt under sammanställningen och behåller deras slutliga placering. Flera instanser av samma objekt kan bli separata filer att ladda ner. Ett polygonnät som lagras som ett objekt hålls ihop. Spara varje del för sig eller välj **Ladda ner delarna som ZIP** för att spara dem tillsammans.

## Behåll mått, placering och material

De exporterade filerna använder millimeter och behåller källmodellernas fysiska mått. En del som är 1 tum bred är till exempel 25,4 mm bred efter export. Verktyget behåller nätets geometri, komponenternas placering och materialresurser som stöds i 3MF, till exempel basfärger och texturer. Välj slicerprofiler och skrivarinställningar när du importerar resultatet. All bearbetning sker på din enhet.

Öppna den exporterade sammanställningen eller en enskild del i [3MF-visaren](../3mf-viewer/). [Specifikationer för 3MF-formatet](https://3mf.io/spec/) · [PrusaSlicers guide till delar och objekt](https://help.prusa3d.com/article/split-to-objects-parts_1751)

## Komprimera en GLB-modell i webbläsaren

Öppna eller släpp en fristående `.glb`-fil. Välj vad som ska komprimeras och klicka på **Komprimera GLB**. Jämför filstorlekarna före och efter komprimering och ladda ner den mindre versionen. Behåll originalfilen om inställningarna inte ger en mindre fil. Modellen stannar på din enhet.

**Komprimera geometri** använder Meshopt på de hörnpunkts- och indexdata som stöds. Lagringen ändras samtidigt som de ursprungliga värdena, antalet trianglar, materialen och animationsdata bevaras. Om geometrin redan är komprimerad finns det ofta lite utrymme kvar att spara.

## Minska storleken på inbäddade texturer

**Konvertera färgtexturer till WebP** kan minska storleken på inbäddade färgtexturer i PNG- och JPEG-format. Sänk **Texturkvalitet** för att få en mindre fil, eller ange **Maximal texturstorlek** för att förkorta den längsta sidan med bibehållna proportioner. Stora texturer står ofta för en stor del av filstorleken hos en detaljerad modell.

Omkodning till WebP kan göra att bilddetaljer går förlorade. Normalkartor, andra datatexturer och färgtexturer med alfamask behåller sina befintliga format. Granska resultatet från det avstånd och med den belysning som du tänker använda.

## Kontrollera stödet i visaren

Resultatet visar vilka komprimeringstillägg som lades till. För glTF 2.0 måste visaren stödja de tillägg som används i filen, till exempel `EXT_meshopt_compression` eller `EXT_texture_webp`. Öppna den nedladdade filen i [GLB- och glTF-visare](/tools/gltf-viewer/) för att granska modellen och materialen innan du delar den.

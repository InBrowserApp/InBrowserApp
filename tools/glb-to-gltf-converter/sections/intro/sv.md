## Konvertera GLB till separata glTF-filer

Öppna en binär glTF 2.0-modell med filändelsen `.glb` eller prova exemplet med textur. Välj **Ladda ner glTF som ZIP** för att spara den läsbara `.gltf`-filen, eventuell `.bin`-buffert och de extraherade texturbilderna. Packa upp ZIP-filen innan du öppnar glTF i ett redigeringsprogram eller en visare. Håll ihop filerna och texturmappen så att modellen kan hitta sina resurser.

glTF med separata filer är praktiskt när du vill granska scenens JSON, byta textur eller redigera och versionshantera enskilda resurser. Konverteringen bevarar den ursprungliga scenen, materialen, animationerna och referenserna till tillägg. Binär geometri och komprimerade nätdata behåller sitt originalformat. Allt sker i webbläsaren.

## Extrahera enskilda texturbilder

Under **Extraherade texturer** visas bilderna som är inbäddade i GLB-filen. Välj **Ladda ner** bredvid en bild för att spara den separat. Verktyget bevarar ursprungliga bilddata och kodning för vanliga PNG- och JPEG-filer och format som stöds via tillägg, till exempel WebP och KTX2. Du kan ladda ner en KTX2-bild till ett kompatibelt redigeringsprogram även om webbläsaren inte kan visa en miniatyr.

Texturer som refererar till externa filer visas separat. Låt filerna ligga kvar på sina ursprungliga relativa sökvägar i förhållande till den exporterade glTF-filen. En modell kan också ha enfärgade material och sakna bilder.

## Öppna exporterad glTF med tillhörande filer

Öppna `.gltf` tillsammans med `.bin`-filen och texturerna i [GLB- och glTF-visaren](../gltf-viewer/), eller välj den uppackade mappen om texturerna finns i undermappar. En GLB med inbäddad geometri och en PNG-textur ger till exempel ett glTF-dokument, en binär geometribuffert och en texturfil. Använd [glTF till GLB-konverteraren](../gltf-to-glb-converter/) för att packa ihop separata filer till en enda GLB-fil igen. [Filformatet glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)

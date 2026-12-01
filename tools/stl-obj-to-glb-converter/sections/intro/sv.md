## Konvertera STL eller OBJ till GLB

Välj en STL- eller OBJ-fil eller prova någon av exempelmodellerna. För en OBJ-modell med texturer väljer du OBJ-filen, dess MTL-materialbibliotek och texturerna i PNG-, JPEG- eller WebP-format samtidigt. Konverteraren bäddar in polygonnätet, de material som stöds och bilderna i en enda binär glTF 2.0-fil. Rotera modellen i förhandsvisningen för att kontrollera resultatet och välj sedan **Ladda ner GLB**. All konvertering sker på din enhet.

Använd GLB om du vill ha en enda fil för en webbplats, presentation eller 3D-visare. STL innehåller vanligtvis trianglar för 3D-utskrift. OBJ kan också innehålla namngivna grupper, texturkoordinater och materialreferenser. De uppgifterna följer med när de tillhörande filerna finns tillgängliga.

## Ta med OBJ-material och texturer

Behåll de ursprungliga filnamnen som OBJ- och MTL-filerna hänvisar till. Använd **Öppna mapp** om texturerna ligger i undermappar eller har samma filnamn. Om du redan har öppnat OBJ-filen väljer du **Lägg till material och texturer** för att ta med rätt MTL-fil och bilder. Om några filer saknas går det fortfarande att konvertera med de material som har hittats.

Konverteraren bevarar diffusa färger, opacitet och texturer för basfärg där det stöds. Komplexa egenskaper hos äldre shaders kan visas annorlunda i glTF-visare. Prova OBJ-exemplet med textur för att se hur modellen, materialfilen och bilden blir en enda GLB-fil.

## Bevara modellens storlek och orientering

GLB använder meter, och Y-axeln pekar uppåt. STL och OBJ anger ingen standardenhet för koordinaternas längd. Välj **Enhet i källmodellen** utifrån den enhet som användes i programmet som exporterade modellen. En STL-modell som är 50 enheter bred och ritad i millimeter blir till exempel 0,05 meter bred i GLB-filen. Som standard används millimeter och Z-axeln uppåt för STL, och meter och Y-axeln uppåt för OBJ.

Använd **Uppåtriktad axel** om en annan axel pekade uppåt i källmodellen. Öppna den nedladdade filen i [GLB- och glTF-visaren](../gltf-viewer/) för att granska den separat. Använd [Reparera STL-nät](../stl-mesh-repair/) om du först behöver granska eller reparera ett nät för 3D-utskrift.

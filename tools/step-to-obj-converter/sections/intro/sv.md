## Konvertera STEP eller STP till Wavefront OBJ

Välj **Öppna fil** eller släpp en modell med filändelsen `.step` eller `.stp` i konverteraren. Exportera en sammanställning som en enda STEP-fil med alla delar innan du konverterar den. Välj **Prova ett exempel** för att konvertera ett monteringsbeslag. Ladda sedan ner `.obj`-filen och öppna den i [OBJ-visaren](../obj-viewer/) eller i ditt 3D-modelleringsprogram. Konverteringen sker lokalt i webbläsaren.

## Behåll delarnas placering, skalan och axlarna

OBJ lagrar koordinater utan måttenhet. Konverteraren anger dem i millimeter. En kant på 60 mm får alltså en koordinatlängd på 60 i OBJ-filen. Välj millimeter vid importen eller anpassa skalan om projektet använder meter. Axlarna i STEP-modellen och delarnas placering bevaras. Om programmet frågar vilken axel som pekar uppåt väljer du samma orientering som i originalmodellen.

## Vad följer med till OBJ-filen?

Konverteraren delar upp CAD-ytor som stöds i trianglar, sparar exporterade delar som namngivna objekt och inkluderar hörnnormaler där de finns. Krökta ytor återges som en approximation med trianglar. Behåll STEP-filen om du vill redigera eller mäta den ursprungliga CAD-geometrin. `.obj`-filen innehåller geometrin. Använd [STEP till GLB-konverteraren](../step-to-glb-converter/) om du även vill spara färger som stöds på kroppar och ytor i en och samma fil.

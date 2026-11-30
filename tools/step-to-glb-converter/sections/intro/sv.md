## Konvertera STEP eller STP till GLB

Välj **Öppna fil** eller släpp en modell med filändelsen `.step` eller `.stp` i konverteraren. Konverteringen sker i webbläsaren och filen stannar på din enhet. Exportera sammanställningen som en enda STEP-fil som innehåller alla delar. Välj **Prova ett exempel** för att konvertera monteringsbeslaget. Välj sedan **Ladda ner GLB** och öppna resultatet i [GLB- och glTF-visaren](../gltf-viewer/).

## Kontrollera skala och orientering

GLB samlar en 3D-scen i en binär glTF-fil för webbvisare och andra program. GLB använder meter, så en kant på 60 mm i STEP-modellen blir 0,06 m i GLB-modellen. Konverteraren låter Z-axeln i STEP motsvara Y-axeln, som pekar uppåt i glTF. Delarna behåller sin placering i förhållande till varandra.

## Vad följer med till GLB-filen?

Konverteraren delar upp CAD-ytor som stöds i trianglar, behåller delarna som separata polygonnät och överför färger som stöds på kroppar och ytor. Krökta ytor återges som en approximation med ett triangelnät. Behåll STEP-filen om du vill redigera eller mäta de ursprungliga CAD-ytorna.

Öppna modellen i [STEP-visaren](../step-viewer/) för att granska den före konverteringen. Använd [STEP till STL-konverteraren](../step-to-stl-converter/) om ditt slicerprogram läser STL.

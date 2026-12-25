## Gör om ett foto till svarta och vita punkter

Välj en stillbild i PNG, JPEG eller WebP eller prova exemplet. Börja med **100 %** för att behålla nyanser i ansikten och himlar. Sänk styrkan för renare konturer i en logotyp. Vid **0 %** avgör ett enda ljusstyrketröskelvärde om varje pixel blir svart eller vit.

Jämför resultatet med originalet och växla till faktisk storlek för att granska punktmönstret. Den anpassade förhandsvisningen kan se grå ut eftersom webbläsaren skalar närliggande punkter tillsammans. Ladda ner PNG-filen för att behålla de ursprungliga pixelmåtten.

## Färgutjämning med Floyd–Steinbergs metod

Varje pixel läggs över vitt och omvandlas till ett ljusstyrkevärde. Den ersätts med det närmaste värdet, svart eller vitt. Vid full styrka förs skillnaden vidare till fyra närliggande pixlar som ännu inte har bearbetats. Pixeln till höger får 7/16 och de tre nedanför får 3/16, 5/16 och 1/16 från vänster till höger.

Ett mellangrått område blir till exempel en blandning av svarta och vita punkter. På avstånd ger mönstret intryck av en mellanton trots att resultatet bara innehåller två färger.

## Förbered bilder för e-papper eller termisk utskrift

[Ändra först bildens storlek](/tools/image-resizer/) till enhetens upplösning. För en skärm på 800 × 480 pixlar, förbered en bild på 800 × 480 innan du använder dithering. Om du ändrar storleken efteråt kan mönstret bli suddigt och grått återkomma.

PNG-filen använder ogenomskinliga svarta och vita pixlar. Filkodningen kan använda mer än en bit per pixel. Om ditt program kräver en 1-bitars BMP, öppna den nedladdade PNG-filen i [BMP-konverteraren](/tools/image-to-bmp-converter/) och välj alternativet 1 bit.

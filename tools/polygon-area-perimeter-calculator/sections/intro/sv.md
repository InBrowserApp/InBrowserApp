## Beräkna area och omkrets från koordinater

Öppna en GeoJSON-fil, klistra in GeoJSON eller ange ett par av latitud och longitud per rad i decimalgrader. I en textlista anger du latitud först, till exempel `51.503, -0.127`. I GeoJSON är ordningen longitud, latitud. Välj **Beräkna** för att se båda måtten. En koordinatlista sluts automatiskt genom att den sista punkten kopplas till den första.

## Så mäts hål och flera polygoner

Kanterna följer de kortaste geodetiska linjerna på ellipsoiden WGS 84. Höjdvärden ignoreras. Använd ringar som inte korsar sig själva och placera eventuella hål innanför den yttre ringen. En polygons area är den mindre av de två ytor som avgränsas av den yttre ringen, med avdrag för eventuella hål. Omkretsen omfattar både ytterkanten och kanterna runt hålen. Om det finns flera polygoner summerar verktyget deras mått. Överlappande områden räknas för varje polygon som innehåller dem.

## Granska polygonen på kartan och välj enheter

Kartan kopplar samman de angivna brytpunkterna för en ungefärlig förhandsvisning, även för konturer som passerar antimeridianen vid 180° longitud. Beräkningen använder de ursprungliga koordinaterna. Välj kvadratmeter, kvadratkilometer, hektar eller acre för arean och meter, kilometer, fot eller engelska mil för omkretsen. Filerna och koordinaterna stannar i webbläsaren.

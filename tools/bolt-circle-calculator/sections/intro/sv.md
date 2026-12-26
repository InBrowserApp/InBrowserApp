## Märk ut en bultcirkel

Bultcirkeldiametern (PCD) är diametern på cirkeln genom hålens **centrum**. En fläns ytterdiameter kan vara mycket större. Ange PCD och antalet jämnt fördelade hål och ställ in centrumkoordinaterna efter origo i ritningen.

Den första vinkeln mäts från den positiva X-axeln mot den positiva Y-axeln. Använd 0° för hålet till höger eller 90° för det översta. När numreringsriktningen ändras ligger det första hålet kvar. Tabellen anger alltid vinklar moturs från den positiva X-axeln.

## Beräkna PCD från intilliggande hål

Mät det raka avståndet mellan två intilliggande centrum, inte bågen längs kanten. För lika stora hål mäter du mellan de två yttre kanterna längs linjen genom hålens centrum och drar av en håldiameter. Det fungerar även med ett udda antal hål.

För N hål är vinkelsteget 360° / N. Avståndet mellan intilliggande centrum är PCD × sin(180° / N). Dela avståndet med samma sinus för att få PCD. Sex hål med 50 mm mellan centrum ger PCD 100 mm och vinkelsteget 60°.

## Kontrollera koordinaterna före bearbetning

För vinkeln θ och radien R = PCD / 2 adderar du R × cos(θ) till centrum X och R × sin(θ) till centrum Y. När exemplet ovan är centrerat i (0; 0) ligger de två första hålen vid 0° och 60° på (50; 0) och ungefär (25; 43,30127) mm.

Kopiera tabellen eller spara den som CSV. Med en angiven håldiameter innehåller DXF-filen bara hålcirklarna i valda enheter. Granska den i [DXF-visaren](../dxf-viewer/) och kontrollera skala, kantavstånd och frigång mot ritningen. Kalkylatorn dimensionerar inte fästelement och kontrollerar inte bärförmåga. Använd [cirkelkalkylatorn](../circle-calculator/) för omkrets och area.

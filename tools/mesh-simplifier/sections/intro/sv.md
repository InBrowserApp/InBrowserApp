## Minska antalet trianglar i ett STL- eller OBJ-nät

Öppna eller släpp en `.stl`-fil i ASCII- eller binärformat eller en `.obj`-fil med polygonytor. Ställ in **Andel trianglar att behålla** och välj **Förenkla nätet**. Ett mål på 20 % innebär att ungefär en femtedel av trianglarna ska vara kvar. Det kan göra det lättare att dela en detaljerad skanning eller öppna en modell med många polygoner i ett slicerprogram eller en redigerare.

Verktyget slår ihop kanter inom en gräns för formavvikelse och bevarar kanterna på öppna ytor. Målet är vägledande. Tunna detaljer, skarpa hörn och öppna kanter kan kräva fler trianglar. Jämför antalet trianglar före och efter för att se hur mycket geometri som togs bort.

## Jämför formen före nedladdning

Växla mellan **Original** och **Förenklat** för att jämföra modellerna från samma vinkel. Slå på **Trådram** för att se var antalet trianglar har minskat. Rotera modellen och granska viktiga detaljer, till exempel små hål, kanter och konturen på en skannad del.

Spara resultatet som STL eller OBJ i originalfilens koordinatsystem. OBJ-filen innehåller triangelgeometrin. Materialtilldelningar, UV-koordinater och texturer följer inte med. Modellen bearbetas på din enhet. Om du vill hitta hål eller andra topologiproblem öppnar du [Kontrollera nätets volym och topologi](/tools/mesh-inspector/).

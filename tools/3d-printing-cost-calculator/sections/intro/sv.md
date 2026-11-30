## Beräkna filamentkostnaden för en 3D-utskrift

När modellen har förberetts i slicerprogrammet anger du utskriftsjobbets totala filamentförbrukning i gram under **Filamentförbrukning**. Använd totalen för hela utskriften, inklusive stöd och eventuellt filament för rensning av munstycket som slicerprogrammet räknar med. Ange vad du betalade under **Pris per spole** och fyll i **Filamentets nettovikt per spole** enligt spolens etikett. Filamentkostnaden är priset för spolen multiplicerat med den andel filament du använder.

Fyll i **Delar i utskriften** för att dela utskriftskostnaden med antalet färdiga delar på byggplattan. Om plattan har flera delar använder du uppskattningarna av filamentåtgång och tid för hela plattan. Ange alla priser i samma valuta. Valutaväljaren styr hur beloppen visas.

## Räkna med el och skrivartid

Öppna **El- och maskinkostnader** och fyll i **Utskriftstid** från slicerprogrammet. Räkna ut elkostnaden med skrivarens genomsnittliga effekt i watt och priset per kilowattimme på elräkningen. Multiplicera effekten med utskriftstiden i timmar och dela med 1 000 för att få kilowattimmar. Effekten kan variera vid uppvärmning och beroende på material och byggplattans temperatur. En elmätare i vägguttaget kan ge ett användbart genomsnitt för en typisk utskrift.

Om du räknar på slitage och underhåll anger du vad det kostar per timme som skrivaren är igång under **Maskinkostnad per timme**. När du sätter ett försäljningspris räknar du med arbete, förpackning och vinst separat.

## Räkneexempel

Välj **Prova ett exempel** för en utskrift som använder 120 g från en spole på 1 000 g som kostar 25. Filamentet kostar 3,00. Med en genomsnittlig effekt på 100 W använder en utskrift på fyra timmar 0,4 kWh. Med ett elpris på 0,25 per kWh tillkommer 0,10. En maskinkostnad på 0,50 per timme ger ytterligare 2,00. Totalkostnaden blir 5,10, eller 2,55 per del om det finns två delar på plattan.

Öppna [G-kodsvisaren](../gcode-viewer/) för att granska utskriftsfilen och dess utskriftsbanor.

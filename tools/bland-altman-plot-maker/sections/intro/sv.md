## Hur läser jag ett Bland–Altman-diagram?

Mät samma storhet med två metoder och använd samma enhet. Klistra in ett mätpar per rad med värdet från metod A först. Paren ska vara oberoende av varandra. Den vågräta axeln visar varje pars medelvärde och den lodräta axeln visar skillnaden med tecken. Ett positivt värde på `A − B` betyder att A ger ett högre mätvärde.

Det första paret i exemplet är 21 och 20. Punkten har medelvärdet 20,5 och skillnaden 1. Om du byter till `B − A` blir skillnaden −1 medan medelvärdet är oförändrat. CSV-filen behåller de ursprungliga radnumren så att du kan hitta mätvärdena bakom varje punkt.

## Hur beräknas 95 % överensstämmelsegränser?

Bias är medelvärdet av skillnaderna. Beräkna stickprovets standardavvikelse (SD) för skillnaderna med `n − 1` i nämnaren vid beräkningen av variansen. För den nedre gränsen drar du bort 1,96 gånger standardavvikelsen från medelskillnaden. För den övre gränsen lägger du till samma värde.

För de tio mätparen i exemplet är medelskillnaden 1 och standardavvikelsen 2. Gränserna ligger vid −2,92 och 4,92. Det sista paret har skillnaden 6 och ligger över den övre gränsen. Kontrollera de ursprungliga mätvärdena och hur de togs fram innan du bestämmer om ett par ska uteslutas.

## Kan de två mätmetoderna användas omväxlande?

Även mätvärden med hög korrelation kan skilja sig åt med ett konstant belopp. Bestäm vilka avvikelser som är godtagbara för ditt ändamål innan du granskar diagrammet. Jämför båda gränserna med den toleransen. En liten medelskillnad kan dölja stora skillnader i enskilda par.

Om skillnaderna är ungefär normalfördelade och deras medelvärde och spridning är stabila över hela mätområdet uppskattar gränserna var cirka 95 % av de enskilda skillnaderna kommer att ligga. Ett konfidensintervall för bias beskriver osäkerheten i den skattade medelskillnaden. Små stickprov kan ge osäkra skattningar. Undersök trender eller en solfjäderformad spridning av punkterna närmare. Vid upprepade mätningar på samma objekt måste analysen ta hänsyn till att mätningarna är beroende av varandra.

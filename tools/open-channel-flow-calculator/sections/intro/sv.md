## Hur mycket vatten kan en kanal leda?

Välj **Beräkna flöde** för att uppskatta flödet vid ett känt vattendjup. Välj **Beräkna djup** för att uppskatta normaldjupet för ett önskat flöde. Mät djupet lodrätt från botten till vattenytan. När du byter enheter räknas mått och flöde om.

- För en rektangulär ränna anger du innerbredden och sätter släntlutningen till 0.
- För ett trapetsformat dike med sidor som sträcker sig 2 m horisontellt för varje meter i höjd anger du 2. Använd den plana bottnens bredd utan slänterna.
- För en symmetrisk V-formad kanal sätter du bottenbredden till 0 och anger en positiv släntlutning.

Ange bottnens längslutning i procent. Ett fall på 1 m över 1 000 m är 0,1 %. Använd [lutningsräknaren](../slope-calculator/) om du känner till fallet och det horisontella avståndet. Välj Mannings n efter den faktiska beklädnaden och dess skick. Växtlighet och skräp ökar motståndet, så ett högre n ger mindre flöde vid samma djup.

## Exempel med en rektangulär ränna

Med en bottenbredd på 2 m, ett djup på 1 m och lodräta väggar är flödesarean 2 m². Botten och de två våta väggarna ger en våt perimeter på 4 m. Den fria ytan räknas inte med. Den hydrauliska radien är därmed 0,5 m. Vid en bottenlutning på 0,1 % och n lika med 0,015 är medelhastigheten cirka 1,328 m/s och flödet 2,656 m³/s.

## Mannings formel och normaldjup

För bottenbredd b, vattendjup y och släntlutning z är arean `A = y(b + zy)` och den våta perimetern `P = b + 2y√(1 + z²)`. Den hydrauliska radien är `R = A/P`. Med lutningen S uttryckt som decimaltal är de metriska ekvationerna `V = R^(2/3) × √S / n` och `Q = AV`. Mått i fot räknas om till meter för beräkningen. Räknaren justerar y tills det beräknade flödet motsvarar det önskade.

Uppskattningen förutsätter att energilinjens lutning är lika med bottenlutningen. Dämning, krökar och förändringar i tvärsnittet kan påverka vattennivån. Ta separat hänsyn till fribord när djupet jämförs med släntens höjd. För ett fullt rör med känd hastighet kan du använda [räknaren för rörflöde](../pipe-flow-rate-calculator/).

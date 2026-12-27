## Hur mycket tryck förloras i ett rör?

Ange känt volymflöde, faktisk innerdiameter och rak längd. Ange absolut råhet i längdenheter. Nominell rörstorlek kan skilja sig från innerdiametern, och korrosion eller avlagringar kan göra äldre rör grövre. För en hydrauliskt slät vägg anges råheten till noll.

Exempelvis ger 60 L/min vatten vid 20 °C genom 10 m rör med 25 mm innerdiameter och 0,0015 mm råhet en medelhastighet på cirka 2,04 m/s. Tryckfallet är **17,43 kPa**, motsvarande **1,78 m** vattenpelare. Vid samma flöde fördubblar dubbel längd förlusten.

## Darcy–Weisbachs ekvation

Dividera flödet med tvärsnittsarean för att få hastigheten v. Tryckfallet i pascal är `Δp = f × (L/D) × ρv²/2`, med längd L och diameter D i meter, densitet ρ i kg/m³ och hastighet i m/s. Dividera med ρ och 9,80665 m/s² för att få tryckhöjdsförlusten i meter av den strömmande vätskan.

[Reynoldstalet](/sv/tools/reynolds-number-calculator/) är `Re = ρvD/μ`. Omvandla dynamisk viskositet μ från mPa·s till Pa·s genom att dividera med 1 000. Vattenexemplet använder 998,2 kg/m³ och 1,002 mPa·s. Ändra båda egenskaperna för andra vätskor eller temperaturer.

- Under 2 300 är Darcy-friktionsfaktorn `64/Re`.
- Från 2 300 till och med 4 000 kan störningar ändra strömningsregimen, så räknaren visar ingen förlustuppskattning.
- Över 4 000 löser räknaren Colebrooks ekvation med Re och förhållandet mellan råhet och diameter. Darcy-faktorn är fyra gånger Fanning-faktorn.

## Ingår böjar eller höjdskillnader?

Uppskattningen gäller stationärt, fullt utvecklat flöde av en newtonsk vätska i ett fyllt cirkulärt rör med konstant diameter. Relativ råhet begränsas till 5 %. Lägg till förluster i ventiler och rördelar separat. Ta hänsyn till höjdskillnad med [kalkylatorn för hydrostatiskt tryck](/sv/tools/hydrostatic-pressure-calculator/). Om hastigheten är känd i stället för flödet, använd [rörflödeskalkylatorn](/sv/tools/pipe-flow-rate-calculator/).

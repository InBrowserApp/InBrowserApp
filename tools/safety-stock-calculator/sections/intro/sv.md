## Hur stort säkerhetslager behövs?

Säkerhetslager är extra lager av en artikel om efterfrågan ökar eller leveransen tar längre tid. Använd samma enheter och tidsbas för efterfrågan och ledtid, till exempel kalenderdagar. Ta med dagar utan efterfrågan. Försäljning under lagerbrist kan underskatta den faktiska efterfrågan.

## Metoden med maximum och medelvärde

Dra den förväntade efterfrågan under ledtiden från mängden som behövs om den maximala dagliga efterfrågan håller i sig under hela den längsta ledtiden.

`Säkerhetslager = maximal daglig efterfrågan × maximal ledtid − genomsnittlig daglig efterfrågan × genomsnittlig ledtid`

Exempel: En butik säljer i genomsnitt 40 enheter per dag, med en topp på 60. Leveranser tar i genomsnitt 9 dagar och högst 12 dagar. Reserven är `60 × 12 − 40 × 9 = 360` enheter. Med 360 enheter förväntad efterfrågan blir beställningspunkten 720. Metoden kan överskatta bufferten om topparna sällan sammanfaller. Den garanterar ingen servicenivå.

## Säkerhetslager efter servicenivå

En cykelservicenivå på 95 % innebär ett mål om ungefär 95 av 100 påfyllningscykler utan lagerbrist. Fyllnadsgraden mäter i stället andelen enheter som levereras direkt. Kalkylatorn använder en ensidig normalapproximation.

`Säkerhetslager = z × √(L × σD² + D² × σL²)`

`D` är genomsnittlig daglig efterfrågan och `L` genomsnittlig ledtid i dagar. Använd [standardavvikelsekalkylatorn](../standard-deviation-percentile-calculator/) på daglig efterfrågan för `σD` och på leveranstider för `σL`. Med en fast ledtid på 9 dagar, en standardavvikelse för daglig efterfrågan på 8 och ett mål på 95 % är reserven cirka `1.645 × 8 × √9`, avrundat uppåt till 40 enheter.

Modellen antar oberoende daglig efterfrågan med stabila medelvärden och en ledtid som är oberoende av efterfrågan. Kontrollera resultatet mot faktisk brist, särskilt för säsongsvaror eller varor som säljs sällan. Vid kontinuerlig översyn jämförs lagerpositionen med [beställningspunkten](../reorder-point-calculator/). Använd [EOQ-kalkylatorn](../eoq-calculator/) för att avgöra beställningsmängden.

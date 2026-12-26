## Så beräknar du optionsvinst vid förfall

Välj en köp- eller säljoption och ange om du köpte eller sålde den för att öppna en position. Ange lösenpris, premie per aktie och en möjlig aktiekurs vid förfall i samma valuta. Kontrollera kontraktets storlek hos din mäklare. En standardoption på amerikanska aktier omfattar vanligen 100 aktier. Använd kalkylatorn endast om antalet levererade aktier motsvarar multiplikatorerna för både lösenpriset och premien. Icke-standardiserade justerade kontrakt ingår inte.

Du köper till exempel en köpoption med lösenpris 100 och premie 4 per aktie. Med 100 aktier per kontrakt betalar du **400**. Om aktien slutar på 110 är köpoptionen värd 10 per aktie. Efter premien är vinsten **600**. Vid 102 har optionen fortfarande ett värde, men du förlorar **200**. Aktiekursen vid nollresultat är **104**.

## Utbetalningsformler för köp- och säljoptioner

Låt `S` vara aktiekursen vid förfall, `K` lösenpriset och `P` premien per aktie. Multiplicera resultatet per aktie med antalet kontrakt och antalet aktier per kontrakt.

- **Köpt köpoption**: vinst per aktie `max(S − K, 0) − P`. Nollpunkt: `K + P`.
- **Köpt säljoption**: vinst per aktie `max(K − S, 0) − P`. Nollpunkt: `K − P`. Om premien överstiger lösenpriset ger ingen icke-negativ aktiekurs nollresultat.
- **Sålda positioner** byter tecken på köparens vinst. Säljaren får premien och åtar sig att leverera eller köpa aktier vid tilldelning.

## Vad begränsar vinsten eller förlusten?

En köpare kan förlora hela premien. En aktie kan falla till noll, vilket begränsar vinsten för köparen av en säljoption och förlusten för säljaren. En aktie har inget fast högsta pris, så en säljare av en oförsäkrad köpoption riskerar obegränsad förlust. Diagrammet visar ett begränsat intervall av aktiekurser.

Beräkningen förutsätter en optionsposition som behålls till förfall. Finansiering, handelskostnader, skatt och kompenserande aktieinnehav ingår inte. Före förfall påverkar även återstående tid och volatilitet optionens pris. För en separat aktieposition, använd [kalkylatorn för aktievinst](../stock-profit-calculator/). För att sätta en vinst i relation till det investerade beloppet kan du prova [ROI-kalkylatorn](../roi-calculator/).

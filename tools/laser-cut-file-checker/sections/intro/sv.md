## Kontrollera ritningen innan du skickar den för laserskärning

Öppna en SVG-fil eller en ASCII-DXF-fil för att granska de vektorkonturer som ska skäras. Förhandsvisningen markerar öppna ändpunkter och dubbla linjesegment, visar ritningens bredd och höjd och uppskattar den totala skärlängden. Prova exempelritningen med ett fäste för att se markeringarna innan du kontrollerar din egen ritning.

## Tolka markeringarna och skärlängden

- **Öppna ändpunkter** markerar ändar som inte möter ett annat segment. Kontrollera att skärkonturerna är slutna, även runt hål och slitsar. En graveringslinje kan vara avsiktligt öppen.
- **Dubbla segment** markerar linjesegment med samma ändpunkter även om de är ritade åt motsatt håll. Skärprogrammet kan göra flera pass längs samma kant. Linjer som överlappar delvis kan behöva granskas i ritprogrammet.
- **Uppskattad skärlängd** summerar de ritade vektorsegmenten, inklusive dubbla segment och öppna banor. Kurvornas längd mäts med en approximation. Maskinens förflyttningar, inloppsbanor och kompensation för skärspaltens bredd beror på skärinställningarna.

Text, rasterbilder, fyllda ytor och andra objekt som inte stöds kan utelämnas. Gör om text till konturer när den ska ingå i skärbanan. Exportera skärkonturerna separat från lager för gravyr eller konstruktion om rapporten bara ska gälla skärningen.

## Kontrollera ritningens skala och skivans mått

Bredden och höjden omfattar hela geometrin. En ram eller en överbliven linje kan göra de uppmätta måtten större än själva detaljen. Använd **Jämför med skivans mått** när du vet vilka mått som finns tillgängliga i ritningens orientering.

Verktyget läser ritningsenheten i DXF-filen om den är angiven. Välj enheten du använde i CAD-programmet om DXF-filen saknar enheter. Längder i SVG följer SVG:s standardenheter, där 96 pixlar motsvarar en tum. Jämför en kant med känd längd med måtten här innan du skickar filen.

[SendCutSends riktlinjer för att förbereda filer](https://sendcutsend.com/guidelines/)

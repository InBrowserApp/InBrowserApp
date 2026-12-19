## Beräkna en triangel

Ange tre mått och lämna okända fält tomma. Varje sida med liten bokstav ligger mittemot vinkeln med motsvarande stor bokstav. Sidan `a` förbinder B och C och ligger mittemot vinkel A. Använd samma enhet för alla sidor. Längder i centimeter ger omkrets i centimeter och area i kvadratcentimeter.

- **SSS** ger tre sidor. Med sidorna 3, 4 och 5 är största vinkeln 90°, omkretsen 12 och arean 6.
- **SAS** ger två sidor och vinkeln mellan dem. `b` och `c` möts i A. Cosinussatsen ger `a² = b² + c² − 2bc cos A`.
- **ASA eller AAS** ger två vinklar och en sida. Dra vinklarna från 180° och använd sedan sinussatsen `a / sin A = b / sin B = c / sin C`.

## Varför kan SSA ge två svar?

Med två sidor och en vinkel mittemot en av dem kan det återstående hörnet ibland ligga på två ställen. Prova `a = 7`, `b = 10` och `A = 30°`. Höjden från C till linjen genom A och B är `10 × sin 30° = 5`. Sidan a är längre än höjden men kortare än b. De två möjliga längderna för c är ungefär 13,56 och 3,76.

Håll b och A fasta. Med a = 5 fås en rätvinklig triangel. Under 5 blir det en lucka, så ingen triangel sluts. Om den kända vinkeln är trubbig måste motstående sida vara längst.

## Kontrollera area och omkrets

Omkretsen är `a + b + c`. Med två sidor och vinkeln mellan dem är arean `bc sin A / 2`. Resultaten avrundas var för sig, så de visade vinklarna kan tillsammans bli något mer eller mindre än 180°.

Om en vinkel redan är 90° behöver [kalkylatorn för rätvinkliga trianglar](/sv/tools/right-triangle-calculator/) bara två mått till. Om basen och den vinkelräta höjden är kända, använd [areakalkylatorn](/sv/tools/area-calculator/).

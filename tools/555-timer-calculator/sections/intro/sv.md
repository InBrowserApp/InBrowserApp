## Vilket 555-läge ska jag använda?

Välj **Astabil** för en upprepad signal, exempelvis en LED-blinkare eller tongenerator. Välj **Monostabil** för en puls efter en trigger. Ange motstånden och tidskondensatorn och välj enheter. Grafen visar den ideala utgången på stift 3. Arbetscykeln är andelen av perioden som utgången är hög.

## Astabil frekvens och arbetscykel

I den klassiska NE555-oscillatorn kopplas RA mellan positiv matning och urladdningsstift 7. RB kopplas mellan stift 7 och de sammankopplade stiften 2 och 6. Kondensatorn kopplas från denna punkt till jord. Den laddas genom båda motstånden från en tredjedel till två tredjedelar av matningsspänningen och laddas ur genom RB.

Med motstånd i ohm och kapacitans i farad fås tiderna i sekunder. Hög tid är `ln(2) × (RA + RB) × C` och låg tid är `ln(2) × RB × C`. Summan är perioden; frekvensen är dess invers. Hög tid delad med perioden ger arbetscykeln.

Med **10 kΩ, 47 kΩ och 10 µF** blir hög tid cirka 395,1 ms och låg tid 325,8 ms: **1,387 Hz** och **54,81 %** arbetscykel. Med positiva motstånd överstiger arbetscykeln alltid 50 % eftersom laddningen tar längre tid än urladdningen.

## Monostabil pulsbredd

Ett motstånd kopplar matningen till stift 6 och 7, och kondensatorn kopplar samma punkt till jord. En kort låg puls på stift 2 startar tidsintervallet. Kondensatorn laddas från noll till två tredjedelar av matningsspänningen. Utgångspulsen varar `ln(3) × R × C`, ofta avrundat till `1.1 × R × C`. Med 10 kΩ och 10 µF blir det cirka **109,86 ms**.

Beräkningarna antar ideala trösklar och standardkoppling utan styrdioder. Komponenttoleranser, kondensatorläckage och fördröjningar påverkar resultatet. Kontrollera komponentens datablad. Använd [RC-tidskonstantkalkylatorn](../rc-time-constant-calculator/) för kondensatorspänningen eller [LED-motståndskalkylatorn](../led-resistor-calculator/) för att välja strömbegränsningsmotstånd.

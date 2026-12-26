## Welke 555-modus gebruik ik?

Kies **Astabiel** voor een herhaald signaal, bijvoorbeeld een ledknipperlicht of toongenerator. Kies **Monostabiel** voor één puls na een triggersignaal. Vul de weerstanden en de timingcondensator in en kies de eenheden. De grafiek toont de ideale uitgang op pen 3. De inschakelduur is het percentage van elke periode waarin de uitgang hoog is.

## Astabiele frequentie en inschakelduur

In de klassieke NE555-oscillator verbindt RA de positieve voeding met ontlaadpen 7. RB verbindt pen 7 met de onderling verbonden pennen 2 en 6. De condensator loopt van dat knooppunt naar massa. Hij laadt via beide weerstanden op van een derde tot twee derde van de voedingsspanning en ontlaadt via RB.

Met weerstand in ohm en capaciteit in farad zijn de tijden in seconden. De hoge tijd is `ln(2) × (RA + RB) × C` en de lage tijd is `ln(2) × RB × C`. Samen vormen ze de periode. De frequentie is het omgekeerde van de periode; de hoge tijd gedeeld door de periode geeft de inschakelduur.

Bij **10 kΩ, 47 kΩ en 10 µF** is de hoge tijd ongeveer 395,1 ms en de lage tijd 325,8 ms. Dat geeft **1,387 Hz** en **54,81%** inschakelduur. Bij positieve weerstanden is die altijd groter dan 50%, omdat opladen langer duurt dan ontladen.

## Monostabiele pulsbreedte

Een weerstand verbindt de voeding met pennen 6 en 7; de condensator verbindt dat punt met massa. Een korte lage puls op pen 2 start de tijdmeting. De condensator laadt van nul tot twee derde van de voedingsspanning. De uitgangspuls duurt `ln(3) × R × C`, vaak afgerond op `1.1 × R × C`. Bij 10 kΩ en 10 µF is dat ongeveer **109,86 ms**.

Deze schattingen gaan uit van ideale drempels en de standaardschakeling zonder stuurdiodes. Componenttoleranties, condensatorlek en schakeltijden beïnvloeden de werkelijke timing. Raadpleeg het datablad. Gebruik de [RC-tijdconstantecalculator](../rc-time-constant-calculator/) voor de condensatorspanning of de [ledweerstandcalculator](../led-resistor-calculator/) voor een stroombegrenzende weerstand.

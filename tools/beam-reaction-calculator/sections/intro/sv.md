## Hur stor last bär varje upplag?

En fritt upplagd balk har ett ledat upplag vid vänstra änden A och ett rullupplag vid högra änden B. En punktlast nära A ger större kraft på A. En jämnt utbredd last över hela spännvidden ger lika stor kraft på varje upplag. Resultaten visar de uppåtriktade krafter som upplagen utövar på balken.

Välj måttenheter och ange sedan avståndet mellan upplagen. När du byter enheter behålls de inmatade talen. Lägg till en rad för varje nedåtriktad kraft och mät varje position från A. För att modellera balkens egenvikt delar du dess totala vikt med längden och tar med värdet i den utbredda lasten.

## Exempel med punktlast och utbredd last

På en 6 m lång balk verkar en last på 12 kN, 2 m från A. En utbredd last på 2 kN/m ger ytterligare 12 kN som verkar i mitten, 3 m från A. Den totala nedåtriktade kraften är 24 kN.

En [krafts moment](../torque-calculator/) är kraften gånger det vinkelräta avståndet till vridpunkten. Kring A ger lasterna `12 × 2 + 12 × 3 = 60 kN·m`. Reaktionen vid B balanserar momentet, så `R_B = 60 ÷ 6 = 10 kN`. Den vänstra reaktionen är `R_A = 24 − 10 = 14 kN`. Tillsammans blir reaktionerna 24 kN.

## När gäller beräkningen?

Ta bort punktlasterna för enbart en utbredd last. Lämna den utbredda lasten tom för enbart en punktlast. En last direkt över ett upplag tas helt upp av det upplaget. Flera hängande massor påverkar reaktionerna på samma sätt som deras sammanlagda vikt applicerad i deras [masscentrum](../center-of-mass-calculator/).

Modellen antar statiska vertikala laster utan utkragningar eller pålagda kraftpar. Den kontrollerar inte balkens hållfasthet eller nedböjning eller upplagens kapacitet. Använd [kraftenheter](../force-calculator/) som newton för punktlaster. Kilogram mäter massa.

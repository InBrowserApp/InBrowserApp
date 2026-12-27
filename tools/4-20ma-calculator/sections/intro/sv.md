## Hur omvandlar jag 4–20 mA till ett processvärde?

Ange värdena som är inställda vid 4 mA och 20 mA på en linjär transmitter. Välj känd storhet och ange mätvärdet. De andra två värdena uppdateras direkt. Den valfria enheten märker mätvärdet och de fem kalibreringspunkterna. Att ändra etiketten omvandlar inte enheter.

För en temperaturtransmitter inställd på −50 °C vid 4 mA och 150 °C vid 20 mA ligger uppmätta 12 mA mitt i spannet. Temperaturen är 50 °C. Här är 4 mA början på området trots att temperaturen där är under noll.

## Hur hittar jag förväntad ström?

Strömspannet är 16 mA. Med `A` och `B` som värdena vid 4 och 20 mA är andelen av spannet `f = (I − 4) / 16` för ström i mA. Processvärdet är `A + f × (B − A)`. För att räkna baklänges från `x`, använd `f = (x − A) / (B − A)` och `I = 4 + 16 × f`.

I temperaturexemplet är 100 °C 75 % av spannet och ger därför 16 mA. Fallande områden fungerar också. Med 10 bar vid 4 mA och 0 bar vid 20 mA ger 8 mA 7,5 bar.

## Kontrollera en transmitter eller PLC-ingång

Kopiera tabellen för att jämföra förväntade värden vid 4, 8, 12, 16 och 20 mA med displayen eller PLC:n. Om du mäter spänning över ett känt motstånd, använd först [Ohms lag](/sv/tools/ohms-law-calculator/). Till exempel ger 3 V över 250 Ω 12 mA.

Värden utanför området extrapoleras. En enhet kan begränsa utgången eller signalera fel. Kontrollera dokumentationen innan du tolkar värdena. Beräkningen antar en linjär signal. För ett differenstryck som fortfarande kräver kvadratrotsutdragning är procent av tryckspannet inte samma sak som procent av flödet. För andra linjära signalområden använder du [linjär interpolation](/sv/tools/linear-interpolation-calculator/).

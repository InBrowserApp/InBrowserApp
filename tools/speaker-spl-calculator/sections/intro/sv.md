## Hur högt låter högtalaren vid lyssningsplatsen?

Hitta känsligheten i högtalarens datablad och välj motsvarande referens. Ange avståndet från en högtalare till lyssningsplatsen och effekten som tillförs. Resultatet uppskattar ljudtrycksnivån (SPL) på högtalarens axel. Ange önskad SPL för att se effekten som behövs på samma avstånd.

En högtalare med 90 dB vid 1 watt och 1 meter ger cirka **90 dB SPL vid 2 meter med 4 watt**. Dubbelt avstånd minskar nivån cirka 6 dB; fyrdubblad effekt återställer den.

`L = S + 10 log₁₀(P) − 20 log₁₀(d)`

S är känsligheten vid 1 W och 1 m, P effekten i watt och d avståndet i meter. För **80 dB SPL** vid 2 meter behövs bara **0,4 W**. En topp 10 dB högre kräver tio gånger mer effekt.

## Varför spelar värdet vid 2,83 V roll?

Vid nominellt 8 Ω motsvarar 2,83 V cirka 1 W; vid 4 Ω cirka 2 W. En högtalare på 4 Ω med 90 dB vid 2,83 V har cirka **87 dB vid 1 W**. Kalkylatorn uppskattar referenseffekten med nominell impedans.

`P = V² / R`

## Vad uppskattningen utelämnar

Modellen antar en punktkälla i fritt fält, utanför närfältet. Reflexioner, placering, frekvens och flera högtalare kan ändra nivån. Impedansen varierar med frekvens och förstärkarklippning eller högtalarkompression kan begränsa toppar. Beräknad effekt fastställer inte säkra lyssningsnivåer eller effekttålighet.

Använd [decibelkalkylatorn](/sv/tools/decibel-calculator/) för oberoende ljudkällor eller [hörlurseffektkalkylatorn](/sv/tools/headphone-power-calculator/) för dB/mW eller dB/V.

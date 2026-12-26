## Hur mycket effekt behöver mina hörlurar?

Ta reda på känslighet och nominell impedans för dina trådbundna hörlurar. Välj enheten i specifikationen. **dB/mW** anger ljudtrycksnivån (SPL) vid 1 milliwatt. **dB/V** vid 1 volt RMS. Valet styr hur det angivna värdet tolkas och resultatet visar motsvarande värde i den andra enheten. Om det bara står dB, fråga tillverkaren om värdet uppmättes vid 1 mW eller 1 V.

Ange önskad nivå och marginal för korta toppar. Till exempel kräver 80 dB SPL med 20 dB marginal en utgång som klarar 100 dB SPL. Det är ett exempel för dimensionering. Långvarig exponering för höga nivåer kan skada hörseln.

## Från känslighet till milliwatt och volt

Vid 100 dB/mW och 32 Ω krävs **1 mW per kanal** för 100 dB SPL, cirka 0,179 V RMS och 5,59 mA RMS. Motsvarande känslighet är 114,95 dB/V. Vid samma impedans behöver hörlurar på 100 dB/V 1 V RMS eller 31,25 mW för samma nivå.

Låt R vara impedansen i ohm och L önskad SPL plus marginal. För känslighet S i dB/mW beräknas effekten P i milliwatt. För dB/V drar du först av `10 × log₁₀(1000 / R)` för att få S.

`P = 10^((L − S) / 10)`

`V = √(P × R / 1000)`

`I (mA) = 1000 × V / R`

## Jämför en DAC eller hörlursförstärkare

Jämför resultatet med förstärkarens effekt per kanal vid samma impedans. En uppgift vid 32 Ω visar inte ensam spänningen vid 300 Ω. Spänning och ström är RMS-värden för vald nivå. Momentana toppar kan vara högre.

Uppskattningen behandlar hörlurarna som en resistiv last. Impedans och känslighet kan variera med frekvens, passform och mätmetod. Resultatet mäter inte faktisk exponering och förutsäger inte volymreglagets läge. Använd [kalkylatorn för Ohms lag](/sv/tools/ohms-law-calculator/) för elektriska värden eller [decibelkalkylatorn](/sv/tools/decibel-calculator/) för oberoende ljudnivåer.

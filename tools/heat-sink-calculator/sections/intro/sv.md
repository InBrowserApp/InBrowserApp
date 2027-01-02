## Vilken kylfläns behöver jag?

Använd den högsta tillåtna termiska resistansen för att välja ut lämpliga kylflänsar för en effekthalvledare vid konstant belastning. Ett lägre värde i °C/W ger en mindre temperaturökning vid samma värmeflöde. Talvärdet är detsamma i K/W. Jämför värden för det luftflöde och det monteringsläge som du räknar med i apparatlådan.

Ange **förlusteffekten som omvandlas till värme**. Räkna inte med effekten som levereras till lasten. En linjär spänningsregulator med ett spänningsfall på 5 V vid 2 A avger ungefär 10 W som värme om du bortser från regulatorns egen strömförbrukning. Vid resistiv last kan du beräkna effekten med [kalkylatorn för Ohms lag](../ohms-law-calculator/).

Använd den högsta lufttemperatur du räknar med nära kylflänsen. Sätt en gräns under komponentens absolut högsta tillåtna övergångstemperatur. Slå upp **RθJC** i databladet för den kapselyta som ligger mot kylflänsen. Använd **RθCS** för den värmeledande dynan eller kylpastan och kontakten mellan ytorna efter montering. Ersätt inget av värdena med den termiska resistansen från halvledarövergången till omgivningen.

## Hur beräknas kylflänsens termiska resistans?

Den högsta tillåtna termiska resistansen från kylflänsen till omgivningen är `RθSA = (Tlimit − Ta) / P − RθJC − RθCS`. Anta en förlusteffekt på 10 W, en omgivningstemperatur på 40 °C och en gräns på 100 °C för halvledarövergången. Med 1,5 °C/W från övergång till kapsel och 0,5 °C/W mellan kapsel och kylfläns får kylflänsens termiska resistans vara **högst 4 °C/W**. Det visade maxvärdet avrundas nedåt vid behov.

Ange 3 °C/W för en tänkbar kylfläns för att kontrollera temperaturerna. Börja vid 40 °C och lägg till 30 °C över kylflänsen, 5 °C över kontaktskiktet och 15 °C inuti komponenten. Kylflänsens bottenplatta når 70 °C, kapseln 75 °C och övergången 90 °C. Då återstår en marginal på 10 °C.

## När gäller uppskattningen?

Modellen med termiska resistanser i serie förutsätter att nästan all värme leds genom kapseln och kylflänsen. Den tar inte hänsyn till betydande värmeavledning genom kretskortet, kylflänsar som delas av flera komponenter eller korta effektpulser. Luftflöde, kontakttryck och förlusteffekt kan ändras under drift. Kontrollera temperaturerna under de mest ogynnsamma driftförhållandena innan du förlitar dig på uppskattningen.

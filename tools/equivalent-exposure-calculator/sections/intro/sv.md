## Ändra slutartid utan att göra bilden mörkare

Börja med en bild som ser rätt ut. Vid f/8, 1/125 s och ISO 100 kan en löpare bli suddig. Välj ISO som värdet som ska beräknas, behåll f/8 och ställ slutartiden på 1/500 s. Den kortare exponeringen släpper in en fjärdedel så mycket ljus. ISO 400 ger liknande ljusstyrka igen men kan göra brus mer synligt.

Ett alternativ är att behålla ISO 100 och öppna bländaren till f/4. Det släpper in fyra gånger så mycket ljus per sekund och minskar skärpedjupet. Prova [skärpedjupssimulatorn](../depth-of-field-simulator/) för att se hur mycket av motivet som är skarpt.

## Så beräknas motsvarande exponering

För en oförändrad scen håller kalkylatorn `t × ISO / N²` konstant. Här är `t` slutartiden i sekunder och `N` bländartalet. ISO ändrar hur kameran återger det infångade ljuset. Det ökar inte ljuset som når sensorn.

Referensens exponeringsvärde normaliserat till ISO 100 är `EV₁₀₀ = log₂(N² / t) − log₂(ISO / 100)`. Ett steg fördubblar eller halverar ljusstyrkan.

## Varför skiljer sig närmaste inställning?

Kamerarattar använder avrundade beteckningar som f/5,6. Kalkylatorn använder de visade talen och väljer närmaste vanliga inställning genom att jämföra steg. En positiv skillnad betyder en ljusare bild och en negativ en mörkare. Kamera och objektiv kan ha ett mindre intervall.

Behåll samma ljus och filter. För lång exponering med ett nytt gråfilter, använd [ND-filterkalkylatorn](../nd-filter-calculator/).

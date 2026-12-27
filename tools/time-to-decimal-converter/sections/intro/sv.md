## Omvandla en tidrapport till decimaltimmar

Klistra in en tidslängd per rad. Du kan blanda timmar och minuter, timmar med sekunder och decimaltimmar i samma kolumn. Kopiera en resultatkolumn tillbaka till kalkylbladet. Tomma rader behålls och varje rad omvandlas separat.

Till exempel är **7:30 lika med 7,5 timmar** eftersom 30 minuter är en halvtimme. Att ange 7,30 som decimaltal betyder 7 timmar och 18 minuter. Kolon skiljer tidsenheter medan decimaltecknet anger en del av en timme.

## Omvandla åt båda håll

- **Tid till decimal**: Dela minuter med 60 och sekunder med 3 600 och lägg båda till timmarna. För `2:15:36` blir resultatet `2 + 15/60 + 36/3600 = 2,26` timmar.
- **Decimal till tid**: Multiplicera med 3 600 och avrunda till närmaste sekund. För 7,25 timmar blir 26 100 sekunder `7:15:00`.
- **Långa pass och korrigeringar**: `27:15` ger 27,25 timmar. Ett avdrag på `-0:30` ger −0,5 timmar. Använd formatet för förfluten tid `[h]:mm:ss` i kalkylblad för att visa mer än 24 timmar.

## Avrundning för fakturering och lön

Decimalkolumnen använder högst valt antal decimaler. Fyra decimaler bevarar hela sekunder vid omvandling tillbaka. Med två avrundas en minut till 0,02 timmar, vilket blir 72 sekunder vid omvandling tillbaka. Tidskolumnen använder alltid ursprunglig indata.

För en summa, använd [tidsadderaren](/sv/tools/time-adder/) före avrundning. För start- och sluttider med raster, använd [arbetstidskalkylatorn](/sv/tools/work-hours-calculator/).

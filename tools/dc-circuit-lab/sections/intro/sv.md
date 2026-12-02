## Beräkna ström, spänningsfall och effekt i en likströmskrets

Välj **Serie**, **Parallell** eller **Blandad**. Ställ sedan in källspänningen och värdena för `R1`, `R2` och `R3`. Välj `Ω`, `kΩ` eller `MΩ` för varje resistor. Kretsschemat och resultaten uppdateras direkt när du ändrar ett värde. Dina värden finns kvar när du byter koppling, så att du kan jämföra vad som händer när samma komponenter kopplas på olika sätt.

Resultaten visar ersättningsresistansen sedd från källan, den totala strömmen och den sammanlagda effekt som utvecklas i resistorerna. Tabellen visar spänningsfall, ström och effekt för varje resistor. Kretsen modelleras med en ideal likspänningskälla och resistorer med fasta värden.

## Prova en blandkopplad krets

I startexemplet ligger `R1 = 100 Ω` i serie med de parallellkopplade resistorerna `R2 = 200 Ω` och `R3 = 300 Ω`. Det parallella paret har en ersättningsresistans på `120 Ω`, vilket ger en total resistans på `220 Ω`. Med en källspänning på `9 V` blir den totala strömmen ungefär `40.91 mA`. Spänningsfallet över `R1` är cirka `4.09 V`, så båda parallellgrenarna får `4.91 V`. Byt till **Serie** med samma komponenter. Resistansen ökar då till `600 Ω` och strömmen minskar till `15 mA`.

## Hur påverkar kopplingen resultatet?

- Vid seriekoppling adderas resistanserna och samma ström går genom varje resistor. En större resistans ger ett större spänningsfall.
- Vid parallellkoppling har alla resistorer samma spänning. Strömmarna i grenarna summeras till den totala strömmen. Ersättningsresistansen är inversen av summan av resistansernas inverser.
- Vid blandkoppling räknar du först ut ersättningsresistansen för det parallellkopplade paret. Lägg sedan till resistansen för den seriekopplade resistorn.

Använd Ohms lag, `V = I × R`, för att kontrollera spänningen och strömmen i varje del av kretsen. Effekten är `P = V × I`. En negativ källspänning gör att strömmen och spänningsfallet byter tecken i förhållande till symbolerna i schemat, medan effekten som utvecklas i resistorerna förblir positiv.

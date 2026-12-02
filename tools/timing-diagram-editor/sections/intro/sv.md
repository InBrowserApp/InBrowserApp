## Skapa ett digitalt tidsdiagram

Välj **Lägg till signal** för att lägga till en rad. Ge signalen ett kort namn och skriv in dess signalform. Varje tecken står för ett tidsintervall, och alla intervall är lika långa. Placera signalerna på separata rader för att jämföra deras övergångar längs samma tidsaxel.

Välj **Ladda exempel** för att se klock-, data- och handskakningssignaler tillsammans. Ändra ett namn eller en signalform och se ändringen direkt i förhandsvisningen. Använd **Ångra** för att få tillbaka de tidigare signalerna efter att du tagit bort en rad eller laddat exemplet.

## Läs och redigera signalernas tillstånd

- `0` betyder logisk låg nivå och `1` betyder logisk hög nivå.
- `x` anger ett okänt tillstånd. Diagrammet visar det som ett skuggat område.
- `z` anger hög impedans. Diagrammet visar det som en streckad linje.
- `.` förlänger föregående tillstånd med ett tidsintervall. En punkt i början innebär att signalen startar i okänt tillstånd. Du kan använda mellanslag för att dela upp signalformen så att den blir lättare att läsa.

I exemplet använder `DATA` följden `x.0.1...z.`. Signalen börjar som okänd i två intervall, är sedan låg i två intervall och hög i fyra intervall och avslutas med hög impedans i två intervall. Jämför övergångarna med `CLK`, som växlar mellan låg och hög nivå vid varje intervall. Ändra ett tecken för att se hur en förskjuten övergång påverkar tidsdiagrammet.

## Exportera ett tidsdiagram för dokumentation

Välj **Ladda ned SVG** för att spara ett vektordiagram till ett dokument, en presentationsbild eller en konstruktionsanteckning. Välj **Ladda ned WaveJSON** för att spara signalnamnen och teckenföljderna med tillstånd som JSON för WaveDrom. Båda exporterna innehåller signaler med giltiga och ifyllda signalformer och använder samma tidsintervall som förhandsvisningen.

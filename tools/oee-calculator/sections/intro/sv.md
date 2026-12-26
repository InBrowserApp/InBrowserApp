## Hur beräknar jag TAK för ett skift?

TAK (OEE) visar hur stor del av den planerade produktionstiden som motsvarar tillverkning av godkända enheter i ideal takt. Använd uppgifter för en maskin eller linje och en produkt med konstant ideal cykeltid.

Utgå från [skiftets längd](../work-hours-calculator/). Dra av raster då ingen produktion var planerad. Räkna med alla stopp under den återstående tiden, även haverier och omställningar. Ange den kortaste cykeltid som går att hålla, i sekunder per enhet. Om en cykel på 60 sekunder ger två enheter anger du **30 sekunder per enhet**.

## Vad betyder tillgänglighet, anläggningsutnyttjande och kvalitet?

- **Tillgänglighet** är drifttiden delad med den planerade produktionstiden. Dra av stopptiden från den planerade tiden för att få drifttiden.
- **Anläggningsutnyttjande** är den ideala tiden för alla enheter delad med den faktiska drifttiden. Använd samma tidsenhet. Ett värde över 100 % tyder på fel i tider eller antal.
- **Kvalitet** är andelen enheter som godkändes direkt. Räkna varje enhet en gång i totalen, även kasserade enheter och enheter som behövde omarbetas.

Multiplicera de tre kvoterna före avrundning för att få TAK-värdet. Du kan också dela den ideala tiden för de godkända enheterna med den planerade produktionstiden. Utan produktion blir resultatet noll även om kvalitetskvoten är odefinierad.

## Hur fördelades de planerade minuterna?

Av **450 minuter** planerad produktion gick 30 minuter till stopp. Drifttiden blev 420 minuter. Vid 30 sekunder per enhet skulle 720 enheter ta 360 minuter i ideal takt. Skillnaden på 60 minuter är hastighetsförlusten. De 36 underkända enheterna motsvarar ytterligare 18 minuter i ideal takt.

Kvar blir 684 godkända enheter och **342 fullt produktiva minuter**, vilket ger ett **TAK-värde på 76 %**. Förlusterna på 30, 60 och 18 minuter motsvarar tillsammans 108 minuter av den planerade tiden. Eventuella senare reparationer räknas separat. För flera skift summerar du de produktiva och de planerade minuterna var för sig före divisionen eller beräknar ett [viktat medelvärde](../weighted-average-calculator/) med planerade minuter som vikter.

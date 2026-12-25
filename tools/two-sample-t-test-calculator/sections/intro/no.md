## Når brukes en t-test for to utvalg?

Bruk Welchs t-test til å sammenligne gjennomsnitt i to uavhengige grupper, også når størrelse eller varians er ulik. Sammenlign for eksempel eksamensresultater fra to studentgrupper. Hvis de samme studentene tok begge prøvene, bruk en paret test. Observasjoner må også være uavhengige innen hver gruppe. Ved små utvalg, se etter omtrent normalfordeling uten sterke uteliggere.

Skriv inn størrelse, gjennomsnitt og **utvalgsstandardavvik** for hver gruppe (med `n − 1`). Har du enkeltresultater, beregn sammendragene separat med [standardavvikskalkulatoren](../standard-deviation-percentile-calculator/). Begge utvalgsstandardavvik må være positive her.

## Les p-verdien og konfidensintervallet

Anta at 30 studenter i A fikk 85 poeng i gjennomsnitt med standardavvik 10. I B fikk 25 studenter gjennomsnitt 79 med standardavvik 12. Observert forskjell er **6 poeng**. 95 % konfidensintervallet for forskjellen i populasjonsgjennomsnitt går fra omtrent −0,07 til 12,07 poeng.

Standardfeilen er `SE = √(10²/30 + 12²/25)`. Seks delt på feilen gir `t ≈ 1,99`. Welchs formel gir omtrent 46,83 frihetsgrader. Ved like populasjonsgjennomsnitt og under testforutsetningene er sannsynligheten for en minst like ekstrem t-statistikk i begge retninger omtrent **5,25 %**.

Ved 5 % signifikansnivå er dette ikke nok til å forkaste like gjennomsnitt. Intervallet inneholder null og tillater også en betydelig fordel for A. Testen fastslår ikke ekvivalens. Bruk [konfidensintervallkalkulatoren](../confidence-interval-calculator/) for ett populasjonsgjennomsnitt.
